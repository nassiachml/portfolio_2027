/** Sert le dossier out/ comme le fera GitHub Pages (sous-chemin, 404). Usage : npm start */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { createGzip } from "node:zlib";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const port = Number(process.env.PORT) || 3000;
const out = path.resolve("out");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".pdf": "application/pdf",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".json": "application/json",
};

createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  let file = url.startsWith(base) ? path.join(out, url.slice(base.length)) : "";
  if (file && existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  const found = file.startsWith(out) && existsSync(file);
  if (!found) file = path.join(out, "404.html");
  const ext = path.extname(file);
  const gzip = /\.(html|js|css|svg|txt|xml|json)$/.test(ext) && /gzip/.test(req.headers["accept-encoding"] || "");
  res.writeHead(found ? 200 : 404, {
    "Content-Type": types[ext] || "application/octet-stream",
    "Cache-Control": "max-age=600",
    ...(gzip && { "Content-Encoding": "gzip" }),
  });
  const stream = createReadStream(file);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
