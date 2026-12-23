import { ImageResponse } from "next/og";

export const alt = "Alabi.Dev — Websites and web apps for businesses and startups";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Static social share card generated at build time.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "96px",
          backgroundColor: "#0b1220",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 118,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          <span>Alabi</span>
          <span style={{ color: "#ff9f1c" }}>.</span>
          <span>Dev</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 34,
            color: "#b6c2d2",
          }}
        >
          Websites and web apps for businesses and startups
        </div>
      </div>
    ),
    size
  );
}
