import { ImageResponse } from "next/og";
import { education, profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "#121211",
          color: "#ece8df",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#9a958a" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ff6a3d" }} />
          Portfolio · {profile.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>{profile.name}</div>
          <div style={{ fontSize: 44, marginTop: 28 }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9a958a", borderTop: "2px solid #2a2a27", paddingTop: 24 }}>
          <span>{profile.stackLine}</span>
          <span>B.Tech · CGPA {education.cgpa}</span>
        </div>
      </div>
    ),
    size,
  );
}
