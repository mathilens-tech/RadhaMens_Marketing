// Builds data/video-scripts-data.js from the three Tamil video Markdown files.
// Usage (from repo root): node tools/build-videos.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const files = [
  ["SH", "Shirts", "SOCIAL-MEDIA/REELS/PENDING/Shirt-Videos-500.md"],
  ["PT", "Pants", "SOCIAL-MEDIA/REELS/PENDING/Pant-Videos-500.md"],
  ["BZ", "Blazers", "SOCIAL-MEDIA/REELS/PENDING/Blazer-Videos-500.md"],
];
const rowRe = /^\| V[A-Z]{2}-\d{3} \|/;
const out = { built: new Date().toISOString().slice(0, 10), products: [] };
for (const [code, name, rel] of files) {
  const lines = fs.readFileSync(path.join(root, rel), "utf8").split(/\r?\n/);
  const moments = []; let cur = null; const seen = new Set();
  for (const l of lines) {
    const h = l.match(/^## (V[A-Z]{2}-M\d{2}) · (.+?) \((.+)\)$/);
    if (h) { cur = { id: h[1], ta: h[2].trim(), en: h[3].trim(), items: [] }; moments.push(cur); continue; }
    if (cur && rowRe.test(l)) {
      const c = l.split("|").slice(1, -1).map(s => s.trim());
      if (c.length !== 5) throw new Error(`${rel}: bad row ${c[0]}`);
      if (seen.has(c[0])) throw new Error(`${rel}: duplicate ${c[0]}`);
      seen.add(c[0]); cur.items.push(c); // [id, hookTa, hookEn, msgTa, msgEn]
    }
  }
  const n = moments.reduce((a, m) => a + m.items.length, 0);
  if (n !== 500 || moments.length !== 20) throw new Error(`${rel}: ${moments.length} moments, ${n} rows`);
  out.products.push({ code, name, moments });
  console.log(`${code}: ${moments.length} moments, ${n} videos`);
}
const js = "window.VIDEO_DATA = " + JSON.stringify(out).replace(/</g, "\u003c") + ";\n";
fs.writeFileSync(path.join(root, "data/video-scripts-data.js"), js);
console.log("wrote data/video-scripts-data.js", (js.length / 1024).toFixed(0) + " KB");
