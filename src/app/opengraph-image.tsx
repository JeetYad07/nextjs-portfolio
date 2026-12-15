import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Generated at build time: the preview card shown on LinkedIn, X, WhatsApp, Slack…
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f5f6f3",
          color: "#16181c",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 44, marginTop: 36, maxWidth: 980, lineHeight: 1.25 }}>
            {site.headline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>
          <span style={{ background: "#f2e27a", padding: "6px 14px" }}>{site.role}</span>
        </div>
      </div>
    ),
    size,
  );
}
