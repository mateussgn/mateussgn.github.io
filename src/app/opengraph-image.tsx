import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { loadGoogleFont } from "@/lib/fonts";
import { palette } from "@/lib/palette";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tagline = "Senior Software Engineer. Java, Spring Boot and React.";

/** The card shown when the site's link is shared: the name over one orange construction rule, on the dot-grid paper. */
export default async function OpengraphImage() {
  const [name, body] = await Promise.all([
    loadGoogleFont("Hedvig Letters Serif", { weight: 400, text: profile.name }),
    loadGoogleFont("Geist", { weight: 400, text: tagline }),
  ]);

  // Any font that failed to download is skipped; the default font fills in.
  const fonts: { name: string; data: ArrayBuffer; style: "normal"; weight: 400 }[] = [];
  if (name) fonts.push({ name: "Hedvig Letters Serif", data: name, style: "normal", weight: 400 });
  if (body) fonts.push({ name: "Geist", data: body, style: "normal", weight: 400 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px 88px",
          background: palette.paper,
          backgroundImage: `radial-gradient(circle at 2px 2px, ${palette.rule} 2px, transparent 2.5px)`,
          backgroundSize: "32px 32px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", marginBottom: 28 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Hedvig Letters Serif",
              fontSize: 128,
              lineHeight: 1.2,
              letterSpacing: "-0.022em",
              color: palette.ink,
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: "flex", height: 2, marginTop: 8, background: palette.accent }} />
        </div>
        <div style={{ display: "flex", fontFamily: "Geist", fontSize: 36, color: palette.muted }}>{tagline}</div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
