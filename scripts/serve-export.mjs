/**
 * Serves the static export in ./out under the deployment base path so the
 * production build can be previewed exactly as GitHub Pages will serve it.
 *
 * Usage: node scripts/serve-export.mjs [port]
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out");
const basePath = "/prabhanshu-portfolio";
const port = Number(process.argv[2] ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  let filePath = join(outDir, clean);
  if (!filePath.startsWith(outDir)) return null;
  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, "index.html");
  } else if (!existsSync(filePath) && existsSync(filePath + ".html")) {
    filePath = filePath + ".html";
  }
  return existsSync(filePath) ? filePath : null;
}

createServer((req, res) => {
  const urlPath = req.url.split("?")[0];
  let rel = urlPath.startsWith(basePath) ? urlPath.slice(basePath.length) : urlPath;
  if (rel === "" || rel === "/") rel = "/index.html";

  const file = resolveFile(rel);
  if (!file) {
    const notFound = join(outDir, "404.html");
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    createReadStream(existsSync(notFound) ? notFound : fileURLToPath(import.meta.url)).pipe(res);
    return;
  }

  res.writeHead(200, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "cache-control": "public, max-age=0, must-revalidate",
  });
  createReadStream(file).pipe(res);
}).listen(port, () => {
  console.log("Preview running at http://localhost:" + port + basePath + "/");
});
