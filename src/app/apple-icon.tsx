import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/fonts";
import { palette } from "@/lib/palette";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon on iPhone and iPad. iOS rounds the corners itself. */
export default async function AppleIcon() {
  const serif = await loadGoogleFont("Hedvig Letters Serif", { weight: 400, text: "M" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: palette.ink,
          color: palette.paper,
          fontFamily: "Hedvig Letters Serif",
          fontSize: 140,
          lineHeight: 1,
          paddingBottom: 10,
        }}
      >
        M
      </div>
    ),
    {
      ...size,
      fonts: serif ? [{ name: "Hedvig Letters Serif", data: serif, style: "normal", weight: 400 }] : undefined,
    },
  );
}
