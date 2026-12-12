/* Fabrique mobile/www à partir du site : mêmes fichiers, mais tout est embarqué (aucun code chargé
   depuis Internet, utilisable hors ligne) et les achats et fonctions d'IA sont retirés.
   Chaque remplacement doit trouver son texte : si le site change, la construction s'arrête au lieu
   de produire une application incomplète. */
const fs = require("node:fs"), path = require("node:path");
const here = __dirname, root = path.resolve(here, ".."), out = path.join(here, "www");
const modules = path.join(here, "node_modules");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "vendor", "fonts"), { recursive: true });
const copy = (from, to, filter) => fs.cpSync(from, path.join(out, to), { recursive: true, filter });
const read = name => fs.readFileSync(path.join(out, name), "utf8");
const write = (name, text) => fs.writeFileSync(path.join(out, name), text);

function replace(name, pattern, to, { optional = false } = {}) {
  const text = read(name);
  const found = typeof pattern === "string" ? text.includes(pattern) : pattern.test(text);
  if (!found && !optional) throw new Error(name + " : texte introuvable : " + pattern);
  write(name, typeof pattern === "string" ? text.split(pattern).join(to) : text.replace(pattern, () => to));
}

/* ---------- fichiers du site */
for (const file of fs.readdirSync(root)) {
  if ((/\.(js|css)$/.test(file) && file !== "sw.js") || ["app.html", "privacy.html", "legal.html"].includes(file)) copy(path.join(root, file), file);
}
for (const folder of ["adaptive-engine", "lab", "content-i18n", "assets"]) copy(path.join(root, folder), folder, source => !/(tests?\.js|\.md)$/.test(source));
for (const file of ["store-content.js", "native.js", "native.css"]) copy(path.join(here, "native", file), file);

/* ---------- bibliothèques embarquées */
copy(path.join(modules, "mathjax", "es5"), "vendor/mathjax", source => !/[\\/]sre([\\/]|$)/.test(source));
copy(path.join(modules, "pdfjs-dist", "build", "pdf.min.js"), "vendor/pdf.min.js");
copy(path.join(modules, "pdfjs-dist", "build", "pdf.worker.min.js"), "vendor/pdf.worker.min.js");
copy(path.join(modules, "@supabase", "supabase-js", "dist", "umd", "supabase.js"), "vendor/supabase.js");
let fonts = "";
for (const subset of ["latin", "latin-ext"]) for (const weight of [400, 500, 600]) {
  const file = "inter-" + subset + "-" + weight + "-normal.woff2";
  copy(path.join(modules, "@fontsource", "inter", "files", file), "vendor/fonts/" + file);
  const range = subset === "latin" ? "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2212" : "U+0100-02BA,U+02BD-02C5,U+1E00-1EFF";
  fonts += "@font-face{font-family:'Inter';font-style:normal;font-weight:" + weight + ";font-display:swap;src:url(vendor/fonts/" + file + ") format('woff2');unicode-range:" + range + "}\n";
}
replace("style.css", /@import url\('https:\/\/fonts\.googleapis\.com[^']*'\);/, fonts);

/* ---------- page de l'application */
replace("app.html", /<script async src="https:\/\/cdn\.jsdelivr\.net\/npm\/pdfjs-dist[^>]*><\/script>/, '<script async src="vendor/pdf.min.js"></script>');
replace("app.html", /<script defer src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^>]*><\/script>/, '<script defer src="vendor/supabase.js"></script>');
replace("app.html", /const sources = \[[\s\S]*?\n  \];/, 'const sources = [["vendor/mathjax/tex-svg.js"]];');
replace("app.html", /\[script\.src, script\.integrity\] = sources\[index\+\+\];\s*script\.crossOrigin = "anonymous";/, "[script.src] = sources[index++];");
for (const host of [" https://cdn.jsdelivr.net", " https://cdnjs.cloudflare.com", " https://fonts.googleapis.com", " https://fonts.gstatic.com"]) replace("app.html", host, "", { optional: true });
replace("app.html", /<link rel="manifest"[^>]*>/, "");
replace("app.html", '<script src="prefs.js', '<script src="native-flag.js"></script>\n  <script src="prefs.js');
replace("app.html", /<script defer src="app\.js/, '<script defer src="store-content.js"></script>\n  <script defer src="app.js');
replace("app.html", '<script defer src="ui-polish.js', '<script defer src="native.js"></script>\n  <script defer src="ui-polish.js');
replace("app.html", "</head>", '  <link rel="stylesheet" href="native.css">\n</head>');
replace("app.html", "<option>Avancé</option>", "");
// Apple refuse les versions d'essai : aucune mention de bêta dans l'application.
replace("app.html", "BÊTA TEST", "TON AVIS");
replace("app.html", /<script defer src="premium-preview\.js[^>]*><\/script>/, "");
fs.rmSync(path.join(out, "premium-preview.js"));
write("native-flag.js", 'window.MATHEVO_STORE_BUILD=true;document.documentElement.classList.add("store-build");\n');
replace("app.js", /https:\/\/cdn\.jsdelivr\.net\/npm\/pdfjs-dist@[0-9.]+\/build\/pdf\.worker\.min\.js/g, "vendor/pdf.worker.min.js");

/* ---------- pages légales : ne pas annoncer un achat qui n'existe pas dans l'application */
replace("privacy.html", "MathEvo est une application en bêta, utilisable en invité.", "MathEvo est utilisable en invité.");
replace("privacy.html", /Des formules Premium payantes sont affichées ;[^.]*\./, "");
replace("legal.html", /Version bêta — /, "Version du ");
replace("legal.html", /Cette version est une bêta expérimentale\.[\s\S]*?offre payante\./, "Cette application est gratuite et ne propose aucun achat.");
replace("legal.html", "<h2>État du service</h2>", "<h2>État du service</h2>", { optional: true });
for (const page of ["privacy.html", "legal.html"]) replace(page, /<script defer src="math-bg\.js[^>]*><\/script>/, "", { optional: true });

fs.copyFileSync(path.join(out, "app.html"), path.join(out, "index.html"));

/* ---------- garde-fou : aucun code ni police chargé depuis Internet */
const remote = /<script[^>]+src="https?:|<link[^>]+href="https?:|@import url\(['"]?https?:|sources = \[\["https?:/;
for (const file of ["index.html", "style.css", "design.css", "onboarding.css"]) if (remote.test(read(file))) throw new Error(file + " charge encore une ressource distante");
console.log("mobile/www construit");
