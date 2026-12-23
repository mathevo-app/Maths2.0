/* Aperçu local : node scripts/serveur.cjs, puis http://localhost:8123/app.html. Ne sert que ce dossier, sur ce PC seulement. */
const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const root = path.resolve(__dirname, ".."), port = Number(process.env.PORT) || 8123;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".cjs": "text/plain; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".mp4": "video/mp4" };
http.createServer((request, response) => {
  let name; try { name = decodeURIComponent(request.url.split("?")[0]); } catch { response.writeHead(400).end(); return; }
  const file = path.join(root, name.endsWith("/") ? name + "index.html" : name);
  if (!file.startsWith(root + path.sep) || file.includes(path.sep + ".")) { response.writeHead(403).end(); return; }
  fs.readFile(file, (error, content) => {
    if (error) { response.writeHead(404).end(); return; }
    response.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" }).end(content);
  });
}).listen(port, "127.0.0.1", () => console.log("MathEvo : http://localhost:" + port + "/app.html"));
