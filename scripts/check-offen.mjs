/* Bricht den Produktions-Build ab, solange im fertigen HTML noch eine offene Pflichtangabe (data-offen) steht. */
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = ".next/server/app";
const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith(".html"));
const open = [];
for (const f of files) if (/data-offen/.test(await readFile(join(root, f), "utf8"))) open.push(f);

if (open.length) {
  console.error(`Offene Pflichtangaben in: ${open.join(", ")}`);
  if (process.env.VERCEL_ENV === "production") process.exit(1);
}
