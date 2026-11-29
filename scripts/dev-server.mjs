// Local preview: static files from the repo root (clean URLs) + /api/progress with in-memory storage.
// Run: node scripts/dev-server.mjs [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handle } from "../api/_progress-core.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2] || 4173);
const files = new Map(); let ver = 0;
const store = {
  async read(p) { const f = files.get(p); return f ? { doc: JSON.parse(JSON.stringify(f.doc)), etag: f.etag } : null; },
  async write(p, doc, etag) { const f = files.get(p); if ((f ? f.etag : null) !== etag) throw { conflict: true }; files.set(p, { doc, etag: "e" + ++ver }); },
};
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain" };

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname === "/api/progress") {
      const chunks = []; for await (const c of req) chunks.push(c);
      const r = new Request(url, { method: req.method, headers: req.headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks) });
      const out = await handle(r, store);
      res.writeHead(out.status, Object.fromEntries(out.headers)); res.end(await out.text()); return;
    }
    let p = path.join(root, decodeURIComponent(url.pathname));
    if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
    else if (!fs.existsSync(p) && fs.existsSync(p + ".html")) p += ".html";
    if (!fs.existsSync(p)) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  } catch (e) { res.writeHead(500); res.end(String(e)); }
}).listen(port, () => console.log("http://127.0.0.1:" + port));
