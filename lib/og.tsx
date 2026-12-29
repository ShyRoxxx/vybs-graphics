import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Vorschaubild für geteilte Links: Name, Zeilen in groß und das Logo. */
export async function ogImage(name: string, lines: string[], fontSize = 92) {
  const svg = await readFile(join(process.cwd(), "public/brand/presenceo-mark.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 80px", background: "#f0f5fb", color: "#061a4a" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{name}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 30, fontSize, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>
            {lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- wird zu einem PNG gerendert, nicht im Browser */}
        <img src={`data:image/svg+xml;base64,${svg}`} width={440} height={400} alt="" />
      </div>
    ),
    ogSize,
  );
}
