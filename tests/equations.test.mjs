// Equations (MathML) of all pages in all three languages: a raised, lowered or stacked part must have exactly the pieces its element takes.
// A browser draws a wrong number without an error, but in the wrong place: the exponent of "10^(pKa − pH)" once stood on the line.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const ROOT = new URL("../", import.meta.url), NEED = {msup: 2, msub: 2, mfrac: 2, mroot: 2, munder: 2, mover: 2, msubsup: 3, munderover: 3};
const pages = dir => fs.readdirSync(new URL(dir, ROOT)).filter(f => f.endsWith(".html")).map(f => dir + f);
/** The faults of one equation: elements with a wrong number of children. */
export function faults(math) {
  const out = [], open = [{name: "", n: 0}];
  for (const m of math.matchAll(/<(\/?)([a-z]+)\b[^>]*?(\/?)>/g)) {
    if (m[1]) { const e = open.pop(); if (e.name in NEED && e.n !== NEED[e.name]) out.push(`${e.name} with ${e.n} parts`); }
    else { open.at(-1).n++; if (!m[3]) open.push({name: m[2], n: 0}); }
  }
  return out;
}
test("the check finds a raised part with too many pieces", () => {
  assert.deepEqual(faults("<math><msup><mn>10</mn><mi>a</mi><mo>−</mo><mi>b</mi></msup></math>"), ["msup with 4 parts"]);
  assert.deepEqual(faults("<math><msup><mn>10</mn><mrow><mi>a</mi><mo>−</mo><mi>b</mi></mrow></msup></math>"), []);
  assert.deepEqual(faults("<math><mfrac><mn>1</mn></mfrac><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup></math>"), ["mfrac with 1 parts"]);
});
test("every equation of the website is well formed, in all three languages", () => {
  let n = 0; const bad = [];
  for (const f of [...pages(""), ...pages("da/"), ...pages("ar/")]) for (const m of fs.readFileSync(new URL(f, ROOT), "utf8").matchAll(/<math\b[\s\S]*?<\/math>/g)) { n++; for (const x of faults(m[0])) bad.push(f + ": " + x); }
  assert.ok(n > 300, "equations found: " + n);
  assert.deepEqual(bad, []);
});
