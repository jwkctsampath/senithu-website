import { COMPANY } from "@/lib/site-config";
import { ImageResponse } from "next/og";

export const alt = `${COMPANY.name} — ${COMPANY.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "80px",
          background: "linear-gradient(135deg, #04080f 0%, #0a1020 50%, #111827 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "60px",
            left: "80px",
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
              background: "linear-gradient(135deg, #22d3ee, #0891b2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#04080f",
            }}
          >
            S
          </div>
          <span style={{ fontSize: "22px", fontWeight: 600, color: "#e2e8f0" }}>
            {COMPANY.name}
          </span>
        </div>

        <div
          style={{
            fontSize: "56px",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.15,
            maxWidth: "800px",
            letterSpacing: "-0.03em",
          }}
        >
          Custom Software &amp; IT Solutions in Sri Lanka
        </div>
        <div
          style={{
            marginTop: "20px",
            fontSize: "22px",
            color: "#94a3b8",
            lineHeight: 1.5,
            maxWidth: "700px",
          }}
        >
          {COMPANY.tagline}
        </div>
        <div
          style={{
            marginTop: "32px",
            display: "flex",
            gap: "24px",
            fontSize: "16px",
            color: "#22d3ee",
          }}
        >
          <span>Software Development</span>
          <span>Web & Mobile Apps</span>
          <span>SaaS Platforms</span>
          <span>Cloud Hosting</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
