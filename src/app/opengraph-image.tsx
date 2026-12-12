import { ImageResponse } from "next/og";

export const alt = "Vape Shop Jaipur — 100% Original Vapes & Same-Day Jaipur Delivery";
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
          backgroundColor: "#060608",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(255, 107, 0, 0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(255, 140, 26, 0.16), transparent 40%)",
          padding: "56px 64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          border: "2px solid rgba(255, 107, 0, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(255, 107, 0, 0.5)",
              backgroundColor: "rgba(255, 107, 0, 0.12)",
              fontSize: "20px",
              fontWeight: 700,
              color: "#FF8C1A",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            100% QR-Verified Original Stock
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#A1A1AA",
            }}
          >
            www.vapeshopinjaipur.in
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              fontSize: "76px",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-2px",
              color: "#FFFFFF",
            }}
          >
            <span>VAPE SHOP</span>
            <span style={{ color: "#FF6B00" }}>JAIPUR</span>
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              lineHeight: 1.35,
              color: "#D4D4D8",
              maxWidth: "960px",
            }}
          >
            Disposable Vapes, Pod Systems, Starter Kits &amp; Nicotine Salts with Same-Day Discreet Delivery Across Jaipur
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "21px",
            color: "#E4E4E7",
            fontWeight: 600,
          }}
        >
          <div>Malviya Nagar • Vaishali Nagar • C-Scheme • Raja Park • Mansarovar</div>
          <div style={{ color: "#FF8C1A", fontWeight: 800 }}>Strictly 18+ • Same-Day Dispatch</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
