const fs = require("fs");
const [md, tpl, outFile] = process.argv.slice(2);
const lines = fs.readFileSync(md, "utf8").split(/\r?\n/);
const cats = []; let cur = null;
for (const l of lines) {
  const h = l.match(/^## (\d+)\. (.+)$/);
  if (h) { cur = { name: h[2].trim(), items: [] }; cats.push(cur); continue; }
  if (cur && /^\| PRB-\d{3} \|/.test(l)) {
    const c = l.split("|").slice(1, -1).map(s => s.trim().replace(/\*/g, ""));
    cur.items.push({ id: c[0], prod: c[1], statement: c[2], situation: c[3], pain: c[4], rel: c[5] });
  }
}
const n = cats.reduce((a, c) => a + c.items.length, 0);
if (cats.length !== 10 || n !== 100) throw new Error(`parsed ${cats.length} cats, ${n} items`);
const json = JSON.stringify({ categories: cats }).replace(/</g, "\u003c");
fs.writeFileSync(outFile, fs.readFileSync(tpl, "utf8").replace("/*__DATA__*/null", json));
console.log(`ok: ${cats.length} categories, ${n} problems`);
