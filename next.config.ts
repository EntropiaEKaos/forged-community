import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";

import { assertCommunityDatabase } from "./scripts/community-local-config.mjs";

if (process.env.DATABASE_URL) assertCommunityDatabase(process.env.DATABASE_URL);
if (process.env.NEXT_PUBLIC_APP_URL && process.env.NEXT_PUBLIC_APP_URL !== "http://127.0.0.1:3000") {
  throw new Error("Community Edition is configured for http://127.0.0.1:3000 only.");
}
execFileSync(process.execPath, ["scripts/generate-community-neutral-art.mjs"], {
  cwd: process.cwd(), stdio: "inherit",
});

const buildDeploySha = (process.env.RUNEFORGE_DEPLOY_SHA?.trim() || process.env.COMMIT_REF?.trim() || "").toLowerCase();
const buildDeployEnvironment = (process.env.RUNEFORGE_DEPLOY_ENV?.trim() || "").toLowerCase();

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  ...(process.env.NODE_ENV === "production" ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }] : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Deployment SHA/environment are public release identity, not secrets. Embedding
  // them keeps provenance available on hosts whose Git metadata exists only at build time.
  env: {
    RUNEFORGE_BUILD_SHA: buildDeploySha,
    RUNEFORGE_BUILD_ENV: buildDeployEnvironment,
  },
  async headers() {
    // CSP is nonce-based and generated per request in src/proxy.ts.
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;