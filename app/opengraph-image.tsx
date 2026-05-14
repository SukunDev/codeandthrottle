import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Code & Throttle"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0D1117",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "60px",
          fontFamily: "sans-serif",
          borderBottom: "4px solid #58A6FF",
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: "#E0E2EA",
            marginBottom: 16,
          }}
        >
          Code & Throttle
        </div>
        <div style={{ fontSize: 24, color: "#C0C7D4" }}>
          From the terminal to the sky.
        </div>
      </div>
    ),
    { ...size }
  )
}
