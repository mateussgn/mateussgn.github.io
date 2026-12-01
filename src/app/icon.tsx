import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/fonts";
import { palette } from "@/lib/palette";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: a serif "M" in paper on the ink. */
export default async function Icon() {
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
          borderRadius: 6,
          background: palette.ink,
          color: palette.paper,
          fontFamily: "Hedvig Letters Serif",
          fontSize: 50,
          lineHeight: 1,
          paddingBottom: 4,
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
