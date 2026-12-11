import type { Product } from "@/types";

/**
 * Open Graph share cards (1200 x 630) for the site and for each product.
 *
 * Rendered to PNG at build time by scripts/og/generate-og.tsx into
 * public/og/, then served as static files. They used to be request-time
 * routes (next/og), which needs a 1.4 MB image renderer and far more CPU per
 * request than a Cloudflare Worker on the free plan allows.
 */

export const OG_SIZE = { width: 1200, height: 630 };

export const SITE_OG_ALT = "PuraVida Natural: botanical extracts and ingredients, manufactured in India";

/** Public path of a product's share card. */
export const productOgPath = (slug: string) => `/og/products/${slug}.png`;
export const SITE_OG_PATH = "/og/site.png";

export function siteCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #062C1D 0%, #0d4a2f 55%, #5a8f0c 100%)",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "#5a8f0c",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          P
        </div>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
          <span style={{ color: "#ffffff" }}>Pura</span>
          <span style={{ color: "#F97316" }}>Vida</span>
        </div>
      </div>

      {/* Headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Satori requires an explicit display on any element with
            more than one child — hence a flex column of two lines
            rather than a <br />. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 66,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          <div style={{ display: "flex" }}>Premium Botanical</div>
          <div style={{ display: "flex" }}>Extracts &amp; Ingredients</div>
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.78)" }}>
          Herbal extracts · Essential oils · Oleoresins · Nutraceuticals
        </div>
      </div>

      {/* Credentials */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {["14+ years", "FSSAI licensed", "Halal India certified", "India & export"].map(
          (badge) => (
            <div
              key={badge}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "#ffffff",
                fontSize: 21,
              }}
            >
              {badge}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export function productCard(product: Product | null) {
  const name = product?.name ?? "Premium Botanical Ingredients";
  const botanical = product?.botanicalName ?? "";
  const active = product?.activeIngredient ?? "";
  const concentration = product?.concentration ?? "";
  const category = product?.category ?? "PuraVida Natural";
  const badges = product?.qualityBadges?.slice(0, 4) ?? ["FSSAI"];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #062C1D 0%, #0d4a2f 60%, #5a8f0c 100%)",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      {/* Brand + category */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "#5a8f0c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            P
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>
            <span style={{ color: "#ffffff" }}>Pura</span>
            <span style={{ color: "#F97316" }}>Vida</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            padding: "8px 18px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.22)",
            color: "rgba(255,255,255,0.9)",
            fontSize: 20,
          }}
        >
          {category}
        </div>
      </div>

      {/* Product */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            fontSize: name.length > 34 ? 58 : 72,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
          }}
        >
          {name}
        </div>

        {botanical ? (
          <div
            style={{
              fontSize: 30,
              color: "rgba(255,255,255,0.7)",
              fontStyle: "italic",
            }}
          >
            {botanical}
          </div>
        ) : null}

        {active ? (
          <div style={{ display: "flex", fontSize: 26, color: "#c3db97" }}>
            {`Active: ${active}${concentration ? ` · ${concentration}` : ""}`}
          </div>
        ) : null}
      </div>

      {/* Certifications */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {badges.map((badge) => (
          <div
            key={badge}
            style={{
              display: "flex",
              padding: "9px 18px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#ffffff",
              fontSize: 20,
            }}
          >
            {badge}
          </div>
        ))}
        <div
          style={{
            display: "flex",
            marginLeft: "auto",
            color: "rgba(255,255,255,0.66)",
            fontSize: 20,
          }}
        >
          puravidanaturalindia.com
        </div>
      </div>
    </div>
  );
}
