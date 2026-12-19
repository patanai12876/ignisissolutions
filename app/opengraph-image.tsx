import { ImageResponse } from "next/og";

export const alt = "Ignisis Solutions — Lahore digital agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "72px", color: "white",
        background: "linear-gradient(125deg, #0B1F3A 0%, #123D75 62%, #1F4FD8 100%)",
      }}>
        <div style={{ display: "flex", color: "#9BC1FF", fontSize: 30, letterSpacing: 4 }}>LAHORE, PAKISTAN</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 20 }}>Ignisis Solutions</div>
        <div style={{ display: "flex", fontSize: 35, marginTop: 18, color: "#D9E7FF" }}>Web Development · SaaS · Digital Marketing</div>
      </div>
    ),
    size,
  );
}
