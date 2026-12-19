import { cpSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

// GitHub Pages publishes the repository root. Only copy the homepage's export.
const root = resolve(import.meta.dirname, "../..");
const out = join(root, "web/out");
if (readFileSync(join(root, "CNAME"), "utf8").trim() !== "www.aetheris.id") {
  throw new Error("Expected the Aetheris Pages repository.");
}
const files = [
  "_next",
  "studio",
  "icon.png",
  "Aetheris-Profil-Perusahaan.pdf",
  "index.txt",
  ...readdirSync(out).filter((name) => name.startsWith("__next.") && name.endsWith(".txt")),
  "index.html",
];

for (const name of files) {
  cpSync(join(out, name), join(root, name), { recursive: true });
}
