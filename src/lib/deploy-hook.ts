/**
 * Requests a rebuild of the site so catalog changes go live.
 *
 * WHY THIS EXISTS
 * The product and category routes use `dynamicParams = false`, which is
 * what makes an unknown slug return a real HTTP 404 instead of a 200
 * carrying a "not found" page. The cost is that the list of valid paths
 * is fixed at build time by generateStaticParams — so a product added
 * through the admin panel has no page until the site rebuilds.
 *
 * This closes that gap: create, update or delete a product or category
 * and a rebuild is requested automatically. New pages are live in about
 * a minute without anyone opening the Vercel dashboard.
 *
 * SETUP (Cloudflare, since December 2026)
 *   The site is built and deployed by .github/workflows/deploy.yml, which
 *   also listens for a "catalog-change" repository_dispatch event. Set:
 *     DEPLOY_GITHUB_REPO   owner/repo, yatharthchopra2424/PURAVIDA
 *     DEPLOY_GITHUB_TOKEN  fine-grained GitHub token for that repo only,
 *                          permission "Contents: Read and write"
 *   A plain webhook URL in DEPLOY_HOOK_URL (or the old
 *   VERCEL_DEPLOY_HOOK_URL) is still honoured if the repo vars are absent.
 *
 * If the variable is unset the app behaves exactly as before, minus the
 * automatic rebuild — nothing breaks, so local development and preview
 * environments need no configuration.
 */

/** Rebuilds are coarse; this stops a burst of edits firing many builds. */
const MIN_INTERVAL_MS = 60_000;
let lastTriggeredAt = 0;

export type DeployHookResult =
  | { triggered: true }
  | { triggered: false; reason: "not_configured" | "debounced" | "failed" };

export async function triggerDeploy(
  reason: string
): Promise<DeployHookResult> {
  const repo = process.env.DEPLOY_GITHUB_REPO?.trim();
  const token = process.env.DEPLOY_GITHUB_TOKEN?.trim();
  const url = process.env.DEPLOY_HOOK_URL?.trim() || process.env.VERCEL_DEPLOY_HOOK_URL?.trim();

  if (!(repo && token) && !url) {
    return { triggered: false, reason: "not_configured" };
  }

  const now = Date.now();
  if (now - lastTriggeredAt < MIN_INTERVAL_MS) {
    console.info(
      `[deploy-hook] Skipped (${reason}) — a rebuild was requested less than ` +
        `${MIN_INTERVAL_MS / 1000}s ago and will pick up this change.`
    );
    return { triggered: false, reason: "debounced" };
  }

  try {
    const response =
      repo && token
        ? await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
            method: "POST",
            headers: {
              Accept: "application/vnd.github+json",
              Authorization: `Bearer ${token}`,
              "User-Agent": "puravida-site",
              "X-GitHub-Api-Version": "2022-11-28",
            },
            body: JSON.stringify({ event_type: "catalog-change", client_payload: { reason } }),
          })
        : await fetch(url!, { method: "POST" });

    if (!response.ok) {
      console.error(
        `[deploy-hook] Failed (${reason}): ${response.status} ${response.statusText}`
      );
      return { triggered: false, reason: "failed" };
    }

    lastTriggeredAt = now;
    console.info(`[deploy-hook] Rebuild requested (${reason}).`);
    return { triggered: true };
  } catch (error) {
    // Never fail the admin action because the rebuild could not be
    // queued — the content change itself already succeeded.
    console.error(`[deploy-hook] Request threw (${reason})`, error);
    return { triggered: false, reason: "failed" };
  }
}
