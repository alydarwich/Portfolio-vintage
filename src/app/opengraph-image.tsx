import { ImageResponse } from "next/og";

export const alt = "The Darwich Record — Ali Darwich, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4ead3",
          color: "#241d13",
          padding: "56px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6b5f4d",
            borderBottom: "2px solid #241d13",
            paddingBottom: 18,
          }}
        >
          <div>Vol. I · Portfolio Edition</div>
          <div style={{ color: "#c0902c" }}>Est. 2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              fontSize: 30,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: "#6b5f4d",
              marginBottom: 12,
            }}
          >
            The Personal Record of a Software Engineer
          </div>
          <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 1, color: "#1c160f" }}>
            Ali Darwich
          </div>
          <div
            style={{
              fontSize: 32,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#8a3324",
              marginTop: 20,
            }}
          >
            Software Engineer · Full-Stack
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#3d352a",
            borderTop: "3px solid #241d13",
            paddingTop: 18,
          }}
        >
          <div>Beirut, Lebanon</div>
          <div style={{ color: "#c0902c", fontStyle: "italic", textTransform: "none" }}>
            &ldquo;All the code that&rsquo;s fit to ship&rdquo;
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
