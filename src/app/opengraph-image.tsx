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
          background:
            "radial-gradient(ellipse 70% 60% at 15% 0%, rgba(139,92,246,0.45), transparent 70%), radial-gradient(ellipse 60% 55% at 95% 100%, rgba(34,211,238,0.30), transparent 70%), #07080f",
          color: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#c4b5fd" }}>{site.role}</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 32, marginTop: 28, color: "#d1d5db", maxWidth: 1000 }}>
          {site.shortBio}
        </div>
      </div>
    ),
    size,
  );
}
