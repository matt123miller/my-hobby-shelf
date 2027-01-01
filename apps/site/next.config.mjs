// @ts-check
import { PrismaPlugin } from "@prisma/nextjs-monorepo-workaround-plugin";

/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation.
 * This is especially useful for Docker builds.
 */
!process.env.SKIP_ENV_VALIDATION && (await import("./src/env/server.mjs"));

/** @type {import("next").NextConfig} */
const config = {
  transpilePackages: ["@repo/db"],
  webpack(config, { isServer }) {
    if (isServer) {
      config.plugins.push(new PrismaPlugin());
    }
    return config;
  },
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  pageExtensions: ["tsx", "ts"],
};
export default config;
