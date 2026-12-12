import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `WebBuzz: modern web apps and websites since ${SITE.founded}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0e0e0e", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 900, letterSpacing: -2 }}>
          <span style={{ color: "#ff6600" }}>Web</span>
          <span>Buzz</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 950 }}>We build modern web apps that grow your business.</div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "#b2b2b2" }}>
            {`${SITE.websitesBuilt} websites built · Since ${SITE.founded} · Kitchener, Ontario`}
          </div>
        </div>
        <div style={{ display: "flex", height: 12, width: 220, background: "#ff6600", borderRadius: 6 }} />
      </div>
    ),
    size,
  );
}
