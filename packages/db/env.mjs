// @ts-check
import { z } from "zod";

export const serverSchema = z.object({
  POSTGRES_DB_HOST: z.string().min(1),
  POSTGRES_DB_PORT: z.coerce.number().int().positive(),
  POSTGRES_DB_NAME: z.string().min(1),
  POSTGRES_DB_USER: z.string().min(1),
  POSTGRES_DB_PASSWORD: z.string().min(1),
  POSTGRES_DB_URL: z.string().url(),
  // POSTGRES_DB_URL_NON_POOLING: z.string().url(),
  NODE_ENV: z.enum(["development", "test", "production"]),
});;

export const formatErrors = (
  /** @type {import("zod").ZodFormattedError<Map<string, string>, string>} */
  errors,
) =>
  Object.entries(errors)
    .map(([name, value]) => {
      if (value && "_errors" in value) return `${name}: ${value._errors.join(", ")}\n`;
    })
    .filter(Boolean);

const parsedEnv = serverSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:\n", ...formatErrors(parsedEnv.error.format()));
  throw new Error("Invalid environment variables");
}

export const env = parsedEnv.data;
