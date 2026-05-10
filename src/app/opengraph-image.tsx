import { ImageResponse } from "next/og";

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
          position: "relative",
          background:
            "linear-gradient(135deg, #1A4A6B 0%, #2B6CB0 50%, #F5EFE6 100%)",
          color: "white",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 15%, rgba(232,213,163,0.35), transparent 30%), radial-gradient(circle at 82% 18%, rgba(255,255,255,0.28), transparent 22%), linear-gradient(to top, rgba(250,250,248,0.18), transparent 45%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "64px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#E8D5A3",
            }}
          >
            Playa del Carmen · Tulum · Riviera Maya
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 780 }}>
            <div style={{ fontSize: 82, lineHeight: 1, fontWeight: 500 }}>
              Freedom Playa
            </div>
            <div style={{ fontSize: 42, lineHeight: 1.18, color: "rgba(255,255,255,0.88)" }}>
              Luxury real estate for a calmer, more credible coastal digital presence.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              fontSize: 28,
              color: "rgba(255,255,255,0.92)",
            }}
          >
            <div
              style={{
                display: "flex",
                padding: "16px 28px",
                borderRadius: 999,
                background: "#25D366",
              }}
            >
              WhatsApp +52 55 6743 6387
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
