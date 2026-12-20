import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "BeamNG Tools — FPS Optimizer, Safe Traffic Calculator, Career Mods & Gear Ratio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 76,
        color: "#f3f5f8",
        backgroundColor: "#0c0e12",
        justifyContent: "space-between",
        borderLeft: "22px solid #f97316",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", color: "#38bdf8", fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>
        PERFORMANCE &amp; TUNING COMPANION · STEAM APP 284160
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 94, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#cbd5e1", fontSize: 38 }}>
          FPS &amp; Traffic Calculator · Gear Ratio Math · Career Mods · FFB
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#9aa5b6" }}>
        beamngtools.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#ea580c" }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 34,
              marginLeft: 10,
              backgroundColor: i % 2 === 0 ? "#f97316" : "#38bdf8",
              transform: "skewX(-20deg)",
            }}
          />
        ))}
      </div>
    </div>,
    size
  );
}
