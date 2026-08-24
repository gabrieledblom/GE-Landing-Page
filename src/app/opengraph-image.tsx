import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.tagline}`;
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
          justifyContent: "space-between",
          background: "#0b0a09",
          backgroundImage:
            "radial-gradient(900px 600px at 85% -10%, rgba(223,162,75,0.22), transparent 60%)",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="46" height="46" viewBox="0 0 32 32" fill="none">
            <path
              d="M23.42 8.58 A 10.5 10.5 0 1 0 23.42 23.42"
              stroke="#f6f2ea"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M13.5 11.6 H 21.6" stroke="#f6f2ea" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M13.5 16 H 19.1" stroke="#dfa24b" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M13.5 20.4 H 21.6" stroke="#f6f2ea" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div style={{ color: "#f6f2ea", fontSize: 30, letterSpacing: -0.5 }}>
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#f6f2ea",
              fontSize: 86,
              lineHeight: 1.05,
              letterSpacing: -2.5,
              maxWidth: 900,
            }}
          >
            Hemsidan som <span style={{ color: "#dfa24b" }}>bokar</span> åt dig.
          </div>
          <div style={{ color: "#a39b8f", fontSize: 30, marginTop: 26, maxWidth: 820 }}>
            Hemsidor med bokningssystem inbyggt, för svenska tjänsteföretag.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#6f6961",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: 8, background: "#dfa24b" }} />
          Väntelistan är öppen
        </div>
      </div>
    ),
    size,
  );
}
