import { ImageResponse } from "next/og";

export const alt = "Vape Shop Jaipur — Authentic Disposable Vapes, Pod Systems & E-Liquids";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 82% 38%, rgba(255, 107, 0, 0.34), rgba(6, 6, 8, 0.98) 54%), #060608",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              border: "2px solid #FF6B00",
              background: "rgba(255, 107, 0, 0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
              color: "#FF8C1A",
            }}
          >
            V
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              vape shop.
            </span>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.28em",
                color: "#FF8C1A",
              }}
            >
              JAIPUR
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "820px", gap: "18px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#FF8C1A",
            }}
          >
            100% QR-VERIFIED • SAME-DAY JAIPUR DISPATCH
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            JAIPUR&apos;S PREMIUM VAPE DESTINATION
          </div>
          <div style={{ fontSize: "24px", color: "#D4D4D8", lineHeight: 1.4 }}>
            Authentic Disposable Vapes, Refillable Pod Systems, Starter Kits &amp; Premium E-Liquids across Jaipur.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 107, 0, 0.28)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#A1A1AA",
          }}
        >
          <span>Malviya Nagar • Vaishali Nagar • C-Scheme • Raja Park • Mansarovar</span>
          <span style={{ color: "#FF8C1A", fontWeight: 700 }}>Strictly 18+ Only</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
