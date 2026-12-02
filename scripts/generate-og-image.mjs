/**
 * Renders public/og-image.svg -> public/og-image.png (1200x630).
 * Social platforms (Twitter/X, LinkedIn, Facebook) do not reliably render SVG
 * preview images, so a PNG is required for link previews to work.
 *
 * Usage: node scripts/generate-og-image.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const svg = await readFile(resolve(root, "public/og-image.svg"));
const png = await sharp(svg, { density: 144 }).resize(1200, 630).png().toBuffer();
await writeFile(resolve(root, "public/og-image.png"), png);
console.log("wrote public/og-image.png", png.length, "bytes");
