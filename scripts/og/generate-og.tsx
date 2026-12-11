/**
 * Renders the Open Graph share cards to PNG files before the site is built.
 *
 *   npx tsx scripts/og/generate-og.tsx
 *
 * Writes public/og/site.png and public/og/products/<slug>.png for every
 * product in the catalog (designs in src/lib/og-cards.tsx). The build then
 * serves them as static files, so no image rendering happens per request.
 * Run by .github/workflows/deploy.yml before `opennextjs-cloudflare build`.
 * Needs the Supabase variables (read from .env.local when present).
 */
import fs from "node:fs";
import path from "node:path";

if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");

async function main() {
  const { ImageResponse } = await import("next/og");
  const { fetchCatalogSnapshot } = await import("../../src/lib/catalog");
  const { OG_SIZE, siteCard, productCard, productOgPath, SITE_OG_PATH } = await import("../../src/lib/og-cards");

  const write = async (publicPath: string, element: React.ReactElement) => {
    const file = path.join("public", publicPath);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const png = Buffer.from(await new ImageResponse(element, OG_SIZE).arrayBuffer());
    fs.writeFileSync(file, png);
  };

  await write(SITE_OG_PATH, siteCard());

  const { products } = await fetchCatalogSnapshot();
  const outDir = path.join("public", "og", "products");
  // Remove cards of products that no longer exist.
  if (fs.existsSync(outDir)) {
    const keep = new Set(products.map((p) => `${p.slug}.png`));
    for (const f of fs.readdirSync(outDir)) if (!keep.has(f)) fs.unlinkSync(path.join(outDir, f));
  }

  let done = 0;
  const queue = [...products];
  const worker = async () => {
    for (let p = queue.shift(); p; p = queue.shift()) {
      await write(productOgPath(p.slug), productCard(p));
      done++;
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log(`og: site card + ${done} product cards written to public/og/`);
}

main().catch((err) => {
  console.error("og: generation failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
