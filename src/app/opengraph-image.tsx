import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/content";

export const alt = "APR 360° Capital Group";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GOLD = "linear-gradient(100deg, #8a6d45 0%, #e3cfa9 40%, #c2a57a 70%, #f0e2c4 100%)";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 40%, #1c1a16 0%, #0b0b0a 70%)",
          color: "#f2ede4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 150,
            fontWeight: 300,
            letterSpacing: 24,
            backgroundImage: GOLD,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          APR<span style={{ fontSize: 64, marginLeft: 12, letterSpacing: 4 }}>360°</span>
        </div>
        <div style={{ marginTop: 20, fontSize: 30, letterSpacing: 22, color: "#d8d2c6" }}>
          CAPITAL GROUP
        </div>
        <div style={{ marginTop: 50, width: 80, height: 1, background: "#c2a57a" }} />
        <div style={{ marginTop: 40, fontSize: 20, letterSpacing: 10, color: "#8f897c" }}>
          {BRAND.tagline.toUpperCase()}
        </div>
      </div>
    ),
    size,
  );
}
