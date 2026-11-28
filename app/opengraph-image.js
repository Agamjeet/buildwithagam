import { ImageResponse } from "next/og";

export const alt = "buildwithagam — Agamjeet Singh Padda. Websites, SaaS, AI, and voice.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0b0b0b",
          color: "#f6f1ea",
          padding: "56px 64px",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "6px",
            background: "#f97316",
          }}
        />
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#f97316",
                marginRight: "12px",
              }}
            />
            <div style={{ display: "flex", fontSize: "22px", fontWeight: 600, letterSpacing: "-0.04em" }}>
              buildwithagam
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#f97316",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginBottom: "18px",
            }}
          >
            Indie hacker
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.055em",
            }}
          >
            <div style={{ display: "flex" }}>Agamjeet Singh Padda</div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "22px",
              fontSize: "28px",
              color: "#a89f93",
              maxWidth: "920px",
              lineHeight: 1.3,
            }}
          >
            Websites, SaaS products, AI consultation, and voice AI for clients worldwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div style={{ display: "flex" }}>
            {["Web", "SaaS", "AI", "Voice"].map((item, i) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  marginRight: i === 3 ? 0 : "12px",
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "1px solid #2c2926",
                  fontSize: "18px",
                  color: "#e4ddd4",
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: "22px", color: "#8c8378", letterSpacing: "-0.02em" }}>
            buildwithagam.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
