// Builds data/tips-data.js from SOCIAL-MEDIA/POST-IDEAS/PENDING/Tips-500-Tamil.md
// Usage (from repo root): node tools/build-tips.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const rel = "SOCIAL-MEDIA/POST-IDEAS/PENDING/Tips-500-Tamil.md";
const lines = fs.readFileSync(path.join(root, rel), "utf8").split(/\r?\n/);
const topics = []; let cur = null; const seen = new Set();
for (const l of lines) {
  const h = l.match(/^## (TIP-T\d{2}) · (.+?)(?: \((.+)\))?$/);
  if (h) { cur = { id: h[1], ta: h[2].trim(), en: (h[3] || h[2]).trim(), items: [] }; topics.push(cur); continue; }
  if (cur && /^\| TIP-\d{3} \|/.test(l)) {
    const c = l.split("|").slice(1, -1).map(s => s.trim()); // [id, product, title, detail]
    if (c.length !== 4) throw new Error("bad row " + c[0]);
    if (seen.has(c[0])) throw new Error("duplicate " + c[0]);
    if (!["SH", "PT", "BZ", "ALL"].includes(c[1])) throw new Error("bad product " + c[0]);
    seen.add(c[0]); cur.items.push(c);
  }
}
const n = topics.reduce((a, t) => a + t.items.length, 0);
if (n !== 500 || topics.length !== 20) throw new Error(`${topics.length} topics, ${n} tips`);
const js = "window.TIPS_DATA = " + JSON.stringify({ built: new Date().toISOString().slice(0, 10), topics }).replace(/</g, "\u003c") + ";\n";
fs.writeFileSync(path.join(root, "data/tips-data.js"), js);
console.log(`${topics.length} topics, ${n} tips · wrote data/tips-data.js ${(js.length / 1024).toFixed(0)} KB`);
