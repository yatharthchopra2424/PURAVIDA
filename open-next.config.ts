import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * OpenNext settings for Cloudflare Workers.
 *
 * Pages are served from what was rendered at build time (static assets
 * cache), not re-rendered on the Worker. Two reasons:
 *   1. Every catalog change already triggers a rebuild (src/lib/deploy-hook.ts),
 *      and product/category routes use dynamicParams = false, so the build is
 *      the source of truth anyway.
 *   2. Rendering a page costs far more than the free plan's 10 ms CPU per
 *      request; serving a stored page costs almost nothing.
 * Cache interception answers those stored pages before the Next server loads.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
