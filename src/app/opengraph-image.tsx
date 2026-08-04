import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const alt = "Horton's Garage Indy — Precision Auto Repair & Tire Service, Indianapolis";
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 88px",
          background: "radial-gradient(1200px 600px at 15% -10%, #0a1526, #04060b 60%), #04060b",
          color: "#e6edf5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 36 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid rgba(34,211,238,0.5)",
              background: "linear-gradient(135deg,#0a1526,#05080f)",
              fontSize: 30,
              color: "#67e8f9",
            }}
          >
            H
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.01em" }}>
              HORTON&apos;S GARAGE
            </div>
            <div style={{ fontSize: 18, letterSpacing: "0.35em", color: "#94a3b8", textTransform: "uppercase" }}>
              Indianapolis · IN
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            background: "linear-gradient(100deg,#e6edf5 30%,#67e8f9 70%,#3b82f6)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Precision Auto Repair
        </div>
        <div style={{ fontSize: 82, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.02em", color: "#ffffff" }}>
          &amp; Tire Service.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 40, fontSize: 24, color: "#9aa7b8" }}>
          <span>4.9 / 5 · 230+ Google Reviews</span>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#22d3ee" }} />
          <span>(317) 690-3494</span>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#22d3ee" }} />
          <span>NAPA AutoCare</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
