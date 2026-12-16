/* Détection de l'appareil : téléphone, tablette ou ordinateur. */
const test = require("node:test");
const assert = require("node:assert/strict");
const { detect, MODES } = require("../devices.js");

test("l'appareil est reconnu d'après l'écran et le pointeur", () => {
  assert.equal(detect({ width: 390, height: 844, coarse: true }), "phone");
  assert.equal(detect({ width: 844, height: 390, coarse: true }), "phone");
  assert.equal(detect({ width: 820, height: 1180, coarse: true }), "tablet");
  assert.equal(detect({ width: 1180, height: 820, coarse: true }), "tablet");
  assert.equal(detect({ width: 1440, height: 900, coarse: false }), "desktop");
  assert.equal(detect({ width: 900, height: 700, coarse: false }), "tablet");
  assert.equal(detect({ width: 600, height: 800, coarse: false }), "phone");
  assert.deepEqual(MODES, ["auto", "phone", "tablet", "desktop"]);
});
