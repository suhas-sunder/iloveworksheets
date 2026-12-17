import type { Config } from "@react-router/dev/config";

// Preserve the existing Express/Docker build, but ship only HTML and assets to Netlify.
const staticNetlify = process.env.WORKSHEETS_STATIC_BUILD === "1";

export default (
  staticNetlify ? { ssr: false, prerender: ["/"] } : { ssr: true }
) satisfies Config;
