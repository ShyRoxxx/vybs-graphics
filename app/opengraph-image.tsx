import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "PRESENCEO: Aus Anfragen werden Aufträge.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const svg = await readFile(join(process.cwd(), "public/brand/presenceo-zeichen.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 80px", background: "#f0f5fb", color: "#061a4a" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>PRESENCEO</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 30, fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>
            <span>Aus Anfragen</span>
            <span>werden</span>
            <span>Aufträge.</span>
          </div>
        </div>
        <img src={`data:image/svg+xml;base64,${svg}`} width={354} height={420} alt="" />
      </div>
    ),
    size,
  );
}
