const fs = require("fs");
const [mdOut, htmlOut] = process.argv.slice(2);
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DIM = [31,28,31,30,31,30,31,31,30,31,30,31];
const themes = [
 ["SH","New-year office shirts: fit check","PRB-001, PRB-010"],
 ["PT","Classic formal trousers: waist and seat fit","PRB-011, PRB-014"],
 ["SH","Interview and fresher shirts","PRB-075, PRB-032"],
 ["PT","Fresher starter trousers","PRB-038, PRB-016"],
 ["SH","Summer breathable shirts","PRB-022, PRB-043"],
 ["PT","Lightweight summer trousers","PRB-027, PRB-048"],
 ["SH","Half-sleeve formal shirts","PRB-044"],
 ["PT","Two-wheeler comfort trousers","PRB-015, PRB-049"],
 ["SH","Low-wrinkle office shirts (only if such fabric is stocked)","PRB-023, PRB-085"],
 ["PT","Travel-ready trousers","PRB-079, PRB-029"],
 ["SH","New joiner and teacher shirts (new academic year)","PRB-072, PRB-006"],
 ["PT","All-day standing and walking trousers","PRB-050, PRB-046"],
 ["SH","Checks and stripes for the office","PRB-063"],
 ["PT","Beyond black and grey: navy, brown, olive","PRB-066, PRB-068"],
 ["SH","Colours for Indian skin tones","PRB-061, PRB-062"],
 ["PT","Classic waist-level trousers for 40+","PRB-018, PRB-020"],
 ["SH","Staff and corporate shirts (bulk orders)","PRB-074"],
 ["PT","Field and sales team trousers","PRB-077, PRB-076"],
 ["SH","Deepavali premium shirt fabrics","PRB-021, PRB-025"],
 ["PT","Deepavali premium trousers","PRB-026, PRB-037"],
 ["SH","The perfect white shirt","PRB-024, PRB-082"],
 ["PT","Built-to-last everyday trousers","PRB-088, PRB-056"],
 ["SH","Year-end shirt wardrobe refresh","PRB-071, PRB-093"],
 ["PT","Complete the look: trousers to match your shirts","PRB-067, PRB-070"],
];
const rows = themes.map((t, i) => {
  const m = Math.floor(i / 2), first = i % 2 === 0;
  const s = first ? 1 : 16, pe = s + 9, prepEnd = first ? 15 : DIM[m];
  return { id: `LCH-2027-${String(i+1).padStart(2,"0")}`, date: `${s} ${M[m]} 2027`,
    promo: `${s}–${pe} ${M[m]}`, prep: `${pe+1}–${prepEnd} ${M[m]}`, prod: t[0], theme: t[1], prb: t[2] };
});
const days = [
 ["1","Launch reveal","Instagram carousel + Story, Facebook post, Google Business post, WhatsApp broadcast"],
 ["2","The problem it solves","Problem → solution carousel using the linked PRB IDs"],
 ["3","Fabric close-up","Reel: texture, weight and colour in daylight"],
 ["4","How we measure","Reel: measurement steps for this product"],
 ["5","Styling combinations","Carousel: shirt and pant pairings"],
 ["6","Mid-point reminder","WhatsApp status, Google Business update, Story poll"],
 ["7","In the workshop","Reel: cutting and stitching in Mannargudi"],
 ["8","Fitting stage","Real fitting moment, shown only with the customer's permission"],
 ["9","Questions answered","Story Q&A and FAQ carousel (care, fabric, process)"],
 ["10","Last call","Visit or WhatsApp CTA across all channels"],
];
let md = `# Product Launch Calendar 2027

> **Status:** DRAFT — PENDING APPROVAL. Cadence set by owner on 2026-12-05; themes are proposals.
> **Rule set by owner:** launch a new product every 15 days, with a 10-day promotion for each.
> **Scope:** formal shirts (SH) and formal pants (PT) only. Every product, fabric, colour and price must be confirmed by Radha Mens before its promotion is written.
> Related: [Campaign-Tracker](Campaign-Tracker.md) · [01-Problem-Statements](../PROBLEM-SOLUTION/01-Problem-Statements.md) · [PROJECT-TRACKER](../PROJECT-TRACKER.md)

## The 15-day cycle

| Days | What happens |
|---|---|
| 1–10 | **Promotion**, following the 10-day plan below |
| 11–15 | **Measure and prepare**: record results, shoot photos, write and approve the next launch's content. Regular problem–solution posts continue. |

Launches fall on the **1st and 16th of each month**, which keeps dates easy to plan. In months with 31 days the gap before the next launch is one day longer; in February it is two days shorter.

**Deadline:** the product for each launch must be confirmed **10 days before its launch date**, so there is time to photograph it and get the content approved.

## 10-day promotion plan (applies to every launch)

| Day | Focus | Channels and format |
|---|---|---|
${days.map(d=>`| ${d[0]} | ${d[1]} | ${d[2]} |`).join("\n")}

No fake reviews, prices or offers. Any discount needs written owner approval.

## 2027 launch calendar (24 launches: 12 SH, 12 PT)

| Launch ID | Launch date | Promotion (10 days) | Measure and prepare | Product | Proposed theme | Linked problems | Product confirmed? |
|---|---|---|---|---|---|---|---|
${rows.map(r=>`| ${r.id} | ${r.date} | ${r.promo} | ${r.prep} | ${r.prod} | ${r.theme} | ${r.prb} | ☐ |`).join("\n")}

## Results log (real data only)

| Launch ID | Reach | New followers | Enquiries (WhatsApp/calls) | Store visits | Orders | Notes |
|---|---|---|---|---|---|---|
${rows.map(r=>`| ${r.id} | | | | | | |`).join("\n")}
`;
fs.writeFileSync(mdOut, md);
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let h = `<section id="launches">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Launch rhythm · Cadence set by owner, themes proposed</span>
      <h2>A new product every 15 days</h2>
      <p>24 launches in 2027 on the 1st and 16th of each month, alternating shirts and pants. Each launch gets 10 days of promotion, then 5 days to measure results and prepare the next one. Each product must be confirmed 10 days before it launches.</p>
    </div>
    <div class="cycle" aria-label="15-day cycle">
      ${Array.from({length:15},(_,i)=>`<div class="d ${i<10?"p":"r"}"><span>${i+1}</span></div>`).join("")}
    </div>
    <div class="legend"><span><i style="background:var(--navy)"></i>Days 1–10 · Promotion</span><span><i style="background:color-mix(in srgb, var(--tape) 45%, transparent)"></i>Days 11–15 · Measure and prepare</span></div>
    <div class="cadence">
      <div><h3>The 10-day plan</h3><ol class="q">${days.map(d=>`<li><b>${esc(d[1])}.</b> <span class="out">${esc(d[2])}</span></li>`).join("")}</ol></div>
    </div>
    <div class="gantt-scroll" style="margin-top:1.5rem" role="region" aria-label="2027 launch calendar, scrolls sideways" tabindex="0">
      <table class="lt"><thead><tr><th>ID</th><th>Launch</th><th>Promotion</th><th>Product</th><th>Proposed theme</th><th>Linked problems</th></tr></thead><tbody>
${rows.map(r=>`        <tr><td class="mono">${r.id.replace("LCH-2027-","L")}</td><td class="mono">${r.date.replace(" 2027","")}</td><td class="mono">${r.promo}</td><td><span class="badge ${r.prod}">${r.prod==="SH"?"SHIRT":"PANT"}</span></td><td>${esc(r.theme)}</td><td class="mono out">${r.prb}</td></tr>`).join("\n")}
      </tbody></table>
    </div>
  </div>
</section>

`;
fs.writeFileSync(htmlOut, h);
console.log(rows.length, "launches", rows.filter(r=>r.prod==="SH").length, "SH");
