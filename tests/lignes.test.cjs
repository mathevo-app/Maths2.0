/* Passage à la ligne des formules trop larges : on coupe devant un signe, jamais à l'intérieur d'une accolade, d'une parenthèse,
   d'une valeur absolue ou d'un intervalle. */
const test = require("node:test");
const assert = require("node:assert/strict");
const { coupe, empile } = require("../lignes.js");
const R = String.raw;

test("une chaîne d'égalités est coupée à partir du deuxième signe", () => {
  assert.deepEqual(coupe(R`AC^2=4{,}2^2+0{,}35^2=17{,}64+0{,}1225=17{,}7625`), [R`AC^2=4{,}2^2+0{,}35^2`, R`=17{,}64+0{,}1225`, R`=17{,}7625`]);
  assert.deepEqual(coupe(R`0<u_n<1`), [R`0<u_n`, R`<1`]);
  assert.deepEqual(coupe(R`\displaystyle\int_0^1x\,dx=\left[\dfrac{x^2}2\right]_0^1=\dfrac12`), [R`\displaystyle \int_0^1x\,dx=\left[\dfrac{x^2}2\right]_0^1`, R`\displaystyle =\dfrac12`]);
});

test("les équivalences, « ou » et les espaces larges passent avant les égalités", () => {
  assert.deepEqual(coupe(R`x^2=4\iff x=2\text{ ou }x=-2`), [R`x^2=4`, R`\iff x=2`, R`\text{ou }x=-2`]);
  assert.deepEqual(coupe(R`f(x)=x^2\quad\text{et}\quad g(x)=2x`), [R`f(x)=x^2`, R`\text{et}`, R`g(x)=2x`]);
  assert.deepEqual(coupe(R`x_1=1,\ x_2=3`), [R`x_1=1,`, R`x_2=3`]);
});

test("à défaut, la première relation puis les sommes", () => {
  assert.deepEqual(coupe(R`f'(x)=3x^2`), [R`f'(x)`, R`=3x^2`]);
  assert.deepEqual(coupe(R`=x^4+4x^3-6x`), [R`=x^4`, R`{}+4x^3`, R`{}-6x`]);
  assert.deepEqual(coupe(R`a^2+2ab+b^2`), [R`a^2`, R`{}+2ab`, R`{}+b^2`]);
});

test("rien n'est coupé à l'intérieur d'un groupe, ni devant un signe d'opposé", () => {
  for (const tex of [R`P(X=2)`, R`\dfrac{a+b}{c-d}`, R`\left(x+1\right)^2`, R`[0\,;\,1[`, R`]-\infty\,;\,-3[`, R`|x-3|`, R`-3x`, R`e^{-x+1}`, R`\begin{pmatrix}1&2\\3&4\end{pmatrix}`, R`\sqrt[3]{x+1}`, R`2\times-3`, R`\{x\in E\mid x>0\}`, R`(a+b)(a-b)`, "x", ""]) assert.equal(coupe(tex), null, tex);
  assert.deepEqual(coupe(R`x\in[-2\,;\,0]\cup[2\,;\,4]`), [R`x`, R`\in[-2\,;\,0]\cup[2\,;\,4]`]);
  assert.deepEqual(coupe(R`u_n\xrightarrow[n\to+\infty]{}0+1`), [R`u_n\xrightarrow[n\to+\infty]{}0`, R`{}+1`]);
  assert.equal(coupe(R`a=b\\c=d`), null, "déjà sur plusieurs lignes");
  assert.equal(coupe(R`a=b\tag{1}`), null);
});

test("les morceaux recollés redonnent la formule", () => {
  for (const tex of [R`P(X=1)+P(X=2)=0{,}3+0{,}2=0{,}5`, R`\sum_{k=1}^nk=\dfrac{n(n+1)}2\approx\dfrac{n^2}2`, R`f(x)-f(a)=(x-a)\left(f'(a)+\varepsilon(x)\right)`]) {
    let texte = tex; for (let k = 0; k < 4; k++) { const p = coupe(texte); if (!p) break; assert.equal(p.join("").replace(/\{\}(?=[+-])/g, ""), texte); texte = p.sort((a, b) => b.length - a.length)[0]; }
  }
});

test("formule centrée : une ligne par étape, signes alignés", () => {
  assert.equal(empile(R`a=b=c`, 1), null);
  assert.equal(empile(R`a=b=c`, 2), R`\begin{aligned}a&=b\\[3pt]&=c\end{aligned}`);
  assert.equal(empile(R`a=b=c`, 3), R`\begin{aligned}&a\\[3pt]&=b\\[3pt]&=c\end{aligned}`);
  assert.equal(empile(R`x+y=1\iff y=1-x`, 1), R`\begin{aligned}&x+y=1\\[3pt]\iff\ &y=1-x\end{aligned}`.replace(R`\ &y`, R`\ & y`));
  assert.equal(empile(R`f(x)=1\quad\text{et}\quad g(x)=2`, 1), R`\begin{aligned}f(x)&=1\\[3pt]&\text{et}\\[3pt]g(x)&=2\end{aligned}`);
  assert.equal(empile(R`=a+b`, 4), R`\begin{aligned}&=a\\[3pt]&\quad{}+b\end{aligned}`);
  assert.equal(empile(R`\begin{cases}x=1\\y=2\end{cases}`, 4), null);
});

test("accolades équilibrées sur toutes les formules des sujets et des fiches", () => {
  const { SUJETS } = require("../sujets-blancs-2.js"), { fiches } = require("../fiches.js"); require("../fiches-college.js"); require("../fiches-lycee.js"); require("../fiches-sup.js");
  const textes = [...SUJETS.flatMap(s => s.parties.flatMap(p => [p.intro || "", ...p.questions.flatMap(q => [q[0], q[2]])])), ...[...fiches.values()].flat().map(l => l.corps)];
  const formules = textes.flatMap(t => [...t.matchAll(/\$([^$]+)\$/g)].map(m => m[1])); assert.ok(formules.length > 1200, String(formules.length));
  const equilibre = t => { const u = t.replace(/\\[{}]/g, ""); return u.split("{").length === u.split("}").length && (t.match(/\\left(?![a-z])/g) || []).length === (t.match(/\\right(?![a-z])/g) || []).length && (t.match(/\\begin/g) || []).length === (t.match(/\\end/g) || []).length && t.split("(").length === t.split(")").length; };
  for (const f of formules) {
    if (!equilibre(f)) continue;
    const file = [f]; for (let k = 0; k < 200 && file.length; k++) { const p = coupe(file.pop()); if (p) { p.forEach(x => assert.ok(equilibre(x) && x.length < f.length + 16, f + " → " + x)); file.push(...p); } }
    assert.equal(file.length, 0, f);
    for (const n of [1, 2, 3, 4]) { const e = empile(f, n); if (e) assert.ok(equilibre(e), e); }
  }
});
