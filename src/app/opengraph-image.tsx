import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Generated at build time: the social preview card shown on LinkedIn, X, WhatsApp, Slack…
export const alt = `${site.name} | ${site.role}`;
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0b0f17 0%, #1e3a8a 100%)",
          color: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#93c5fd" }}>{site.role}</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 32, marginTop: 28, color: "#d1d5db", maxWidth: 1000 }}>
          {site.shortBio}
        </div>
      </div>
    ),
    size,
  );
}
