/** Serves ./out from /croi, the way GitHub Pages does, including its 404 page. */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const BASE = "/croi";
const ROOT = join(import.meta.dirname, "..", "out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  let file = pathname.startsWith(`${BASE}/`)
    ? join(ROOT, normalize(decodeURIComponent(pathname.slice(BASE.length))))
    : "";
  if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = file.startsWith(ROOT) && existsSync(file);
  if (!found) file = join(ROOT, "404.html");
  response.writeHead(found ? 200 : 404, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(response);
}).listen(4180, () => console.log(`http://localhost:4180${BASE}/`));
