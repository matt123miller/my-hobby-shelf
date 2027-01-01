// @ts-check
import { env as serverEnv } from "@repo/db/env.mjs";
import { env as clientEnv } from "./client.mjs";

export const env = { ...serverEnv, ...clientEnv };
