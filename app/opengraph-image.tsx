import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fraunces = await readFile(
    join(process.cwd(), "node_modules/@fontsource/fraunces/files/fraunces-latin-400-normal.woff")
  );
  const plexMono = await readFile(
    join(process.cwd(), "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff")
  );

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundImage:
            "radial-gradient(ellipse 60% 60% at 70% 20%, rgba(156,59,46,0.22), transparent 60%)",
          backgroundColor: "#0D0B0A",
        }}
      >
        <div
          style={{
            fontFamily: "IBM Plex Mono",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8C877E",
            marginBottom: 28,
          }}
        >
          Immersive art · music · technology
        </div>
        <div style={{ fontFamily: "Fraunces", fontSize: 108, color: "#F3EEE7", display: "flex" }}>
          UDO
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 400 },
        { name: "IBM Plex Mono", data: plexMono, style: "normal", weight: 500 },
      ],
    }
  );
}
