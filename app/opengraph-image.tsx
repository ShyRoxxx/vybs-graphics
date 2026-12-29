import { ogImage, ogSize } from "@/lib/og";

export const alt = "PRESENCEO: Aus Anfragen werden Aufträge.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage("PRESENCEO", ["Aus Anfragen", "werden", "Aufträge."]);
}
