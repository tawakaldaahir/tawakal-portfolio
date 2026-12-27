import { ImageResponse } from "next/og";

export const alt = "Tawakal Dahir Isse, Computer Networks and Cybersecurity";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 80, background: "#0B1220", color: "#E5E7EB",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#22C55E" }}>Aspiring SOC Analyst</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, color: "#22D3EE", marginTop: 16 }}>
          Tawakal Dahir Isse
        </div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 24 }}>
          Computer Networks &amp; Cybersecurity Graduate
        </div>
      </div>
    ),
    size
  );
}
