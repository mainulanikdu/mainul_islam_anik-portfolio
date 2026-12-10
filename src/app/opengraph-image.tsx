import { ImageResponse } from "next/og";

export const alt = "Mainul Islam Anik — Sales Executive & Key Account Manager";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#0B0F19",
          backgroundImage:
            "radial-gradient(circle at 75% 40%, rgba(59,130,246,0.28) 0%, rgba(11,15,25,0) 60%)",
          border: "1px solid #1E293B",
          color: "#F3DEC4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #1E293B",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#111827",
                border: "1.5px solid #3B82F6",
                fontSize: "20px",
                fontWeight: 800,
                color: "#F3DEC4",
              }}
            >
              MA
            </div>
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: "#94A3B8",
                textTransform: "uppercase",
              }}
            >
              MAINUL ISLAM ANIK
            </span>
          </div>
          <span
            style={{
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              color: "#60A5FA",
              textTransform: "uppercase",
            }}
          >
            DHAKA · EST. 2026
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span
            style={{
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: "#93B4E8",
              textTransform: "uppercase",
            }}
          >
            KEY ACCOUNT STRATEGIST
          </span>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.02em",
              color: "#F3DEC4",
            }}
          >
            Sales Executive &amp; Key Account Manager
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1E293B",
            paddingTop: "22px",
            fontSize: "16px",
            letterSpacing: "0.14em",
            color: "#94A3B8",
            textTransform: "uppercase",
          }}
        >
          <span>Be-Up Tech Agency (Betopia Group)</span>
          <span style={{ color: "#60A5FA" }}>mainulislamanik.vercel.app ↗</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
