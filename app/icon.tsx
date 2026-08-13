import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const fraunces = await readFile(
    join(process.cwd(), "node_modules/@fontsource/fraunces/files/fraunces-latin-400-normal.woff")
  );

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0D0B0A",
        }}
      >
        <div style={{ fontFamily: "Fraunces", fontSize: 34, color: "#F3EEE7", display: "flex" }}>
          U
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, style: "normal", weight: 400 }] }
  );
}
