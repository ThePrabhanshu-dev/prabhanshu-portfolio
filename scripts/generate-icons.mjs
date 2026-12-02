/**
 * Renders public/favicon.svg -> public/apple-icon.png (180x180).
 * iOS does not support SVG favicons, so a PNG apple-touch-icon is required.
 *
 * Usage: node scripts/generate-icons.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const svg = await readFile(resolve(root, "public/favicon.svg"));
const png = await sharp(svg, { density: 384 }).resize(180, 180).png().toBuffer();
await writeFile(resolve(root, "public/apple-icon.png"), png);
console.log("wrote public/apple-icon.png", png.length, "bytes");
