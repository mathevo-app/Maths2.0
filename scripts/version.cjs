/* Met à jour les numéros de version (?v=) de app.html, sw.js, des pages légales, du labo et du suivi des parents d'après le contenu des
   fichiers : un fichier modifié change de numéro, les autres le gardent. À lancer avant chaque mise en ligne :
   node scripts/version.cjs */
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8").replace(/\r\n/g, "\n");
// Le dossier est synchronisé par OneDrive, qui verrouille parfois un fichier un court instant : on réessaie.
const write = (name, text) => {
  if (read(name) === text) return;
  for (let tries = 0; ; tries++) {
    try { fs.writeFileSync(path.join(root, name), text); return; }
    catch (error) { if (tries >= 20) throw error; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); }
  }
};
const hash = text => crypto.createHash("sha1").update(text).digest("hex").slice(0, 8);
const local = url => !/^(https?:|data:|#)/.test(url);

// Le labo charge ses fichiers lui-même, avec une version commune.
const LAB = ["math", "plot", "shell", "college", "lycee", "analysis", "algebra", "sup"].map(n => "lab/" + n + ".js");
const labVersion = hash(LAB.map(read).join(""));
write("lab-loader.js", read("lab-loader.js").replace(/VERSION\s*=\s*"[^"]*"/, 'VERSION="' + labVersion + '"'));
const versionOf = file => LAB.includes(file) ? labVersion : hash(read(file));

// dossier : celui de la page, quand ses adresses ne partent pas de la racine.
const stamp = (text, dossier = "") => text.replace(/(src|href)="([^"?]+\.(?:js|css))(?:\?v=[^"]*)?"/g, (all, attr, file) => local(file) ? attr + '="' + file + "?v=" + versionOf(path.posix.join(dossier, file)) + '"' : all);
let app = stamp(read("app.html"));
write("app.html", app);
for (const page of ["privacy.html", "legal.html"]) write(page, stamp(read(page)));

/* Suivi des parents (parents/) : sa page, son propre cache, et les polices et icônes qu'elle affiche. */
const suivi = stamp(read("parents/index.html"), "parents");
write("parents/index.html", suivi);
const images = ["manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"], polices = ["inter-latin-wght-normal", "playwrite-fr-moderne-latin-400-normal"].map(f => "../assets/fonts/" + f + ".woff2");
const coreSuivi = ["./", ...[...suivi.matchAll(/(?:src|href)="([^"]+\.(?:js|css)\?v=[^"]+)"/g)].map(m => m[1]), ...images, ...polices];
const empreinte = hash(suivi + images.map(f => crypto.createHash("sha1").update(fs.readFileSync(path.join(root, "parents", f))).digest("hex")).join());
write("parents/sw.js", read("parents/sw.js").replace(/const CACHE = "[^"]*", CORE = \[[^\]]*\];/, () => 'const CACHE = "parents-' + empreinte + '", CORE = ' + JSON.stringify(coreSuivi) + ";"));

/* Fichiers gardés pour le mode hors ligne : tout ce que charge app.html, plus les pages et les polices. */
const loaded = [...app.matchAll(/(?:src|href)="([^"]+\.(?:js|css)\?v=[^"]+)"/g)].map(m => m[1]).filter(local);
const fonts = fs.readdirSync(path.join(root, "assets", "fonts")).filter(f => f.endsWith(".woff2")).map(f => "assets/fonts/" + f);
const fixed = ["", "index.html", "app.html", "app-notebook.html", "landing.html", "privacy.html", "legal.html", "manifest.webmanifest", "assets/icon.svg", "assets/icon-192.png", "assets/apple-touch-icon.png", read("acces.js").match(/assets\/derive\.jpg\?v=\w+/)[0]];
const core = [...new Set([...fixed, ...loaded, ...LAB.map(f => f + "?v=" + labVersion), ...fonts])].map(f => "./" + f);
let sw = read("sw.js").replace(/const CORE = \[[^\]]*\];/, "const CORE = " + JSON.stringify(core) + ";");
const find = name => core.find(url => url.startsWith("./" + name));
sw = sw.replace(/Promise\.all\(\["\.\/app\.html", "\.\/app\.js[^"]*", "\.\/style\.css[^"]*"\]/, 'Promise.all(["./app.html", "' + find("app.js") + '", "' + find("style.css") + '"]');
sw = sw.replace(/const CACHE = "[^"]*"/, 'const CACHE = "mathevo-runtime-' + hash(core.join() + app) + '"');
write("sw.js", sw);
console.log("Versions à jour :", loaded.length, "fichiers,", core.length, "ressources hors ligne.");
