/* Icône (1024 px, sans transparence ni coins arrondis : iOS les applique lui-même) et écran de lancement. */
const fs = require("node:fs"), path = require("node:path"), sharp = require("sharp");
const assets = path.join(__dirname, "ios", "App", "App", "Assets.xcassets");
const svg = fs.readFileSync(path.join(__dirname, "..", "assets", "icon.svg"), "utf8");
(async () => {
  const square = Buffer.from(svg.replace('rx="30"', 'rx="0"'));
  await sharp(square, { density: 600 }).resize(1024, 1024).flatten({ background: "#4a7bea" }).png().toFile(path.join(assets, "AppIcon.appiconset", "AppIcon-512@2x.png"));
  const logo = await sharp(Buffer.from(svg), { density: 600 }).resize(560, 560).png().toBuffer();
  const splash = await sharp({ create: { width: 2732, height: 2732, channels: 3, background: "#0b1020" } }).composite([{ input: logo, gravity: "centre" }]).png().toBuffer();
  for (const name of ["splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"]) fs.writeFileSync(path.join(assets, "Splash.imageset", name), splash);
  console.log("icône et écran de lancement créés");
})();
