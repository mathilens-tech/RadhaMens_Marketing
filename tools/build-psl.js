// Builds data/problem-solutions-data.js from the three 500-problem Markdown files.
// Usage (from repo root): node tools/build-psl.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const files = [
  ["SH", "Formal Shirts", "PROBLEM-SOLUTION/Shirts-500.md"],
  ["PT", "Formal Pants", "PROBLEM-SOLUTION/Pants-500.md"],
  ["BZ", "Blazers", "PROBLEM-SOLUTION/Blazers-500.md"],
];
const out = { built: new Date().toISOString().slice(0, 10), products: [] };
for (const [code, name, rel] of files) {
  const lines = fs.readFileSync(path.join(root, rel), "utf8").split(/\r?\n/);
  // Tamil problem statements (optional), matched by ID
  const ta = {};
  const taFile = path.join(root, "PROBLEM-SOLUTION/TAMIL", path.basename(rel).replace(".md", "-Tamil.md"));
  if (fs.existsSync(taFile)) for (const l of fs.readFileSync(taFile, "utf8").split(/\r?\n/)) {
    const m = l.match(/^\| ([A-Z]{2}-\d{3}) \| (.+) \|$/); if (m) ta[m[1]] = m[2].trim();
  }
  const cats = []; let cur = null; const seen = new Set();
  for (const l of lines) {
    const h = l.match(/^## ([A-Z]{2}-C\d{2}) · (.+)$/);
    if (h) { cur = { id: h[1], name: h[2].trim(), items: [] }; cats.push(cur); continue; }
    if (cur && l.startsWith(`| ${code}-`) && /^\| [A-Z]{2}-\d{3} \|/.test(l)) {
      const c = l.split("|").slice(1, -1).map(s => s.trim());
      if (c.length !== 6) throw new Error(`${rel}: bad row ${c[0]}`);
      if (seen.has(c[0])) throw new Error(`${rel}: duplicate ${c[0]}`);
      seen.add(c[0]);
      cur.items.push(c.concat(ta[c[0]] || "")); // [id, problem, situation, cause, solution, hook, problemTamil]
    }
  }
  const n = cats.reduce((a, c) => a + c.items.length, 0);
  if (n !== 500 || cats.length !== 20) throw new Error(`${rel}: ${cats.length} categories, ${n} rows`);
  out.products.push({ code, name, categories: cats });
  const nTa = cats.reduce((a, c) => a + c.items.filter(r => r[6]).length, 0);
  console.log(`${code}: ${cats.length} categories, ${n} problems, ${nTa} with Tamil`);
}
const js = "window.PSL_DATA = " + JSON.stringify(out).replace(/</g, "\u003c") + ";\n";
fs.writeFileSync(path.join(root, "data/problem-solutions-data.js"), js);
console.log("wrote data/problem-solutions-data.js", (js.length / 1024).toFixed(0) + " KB");
