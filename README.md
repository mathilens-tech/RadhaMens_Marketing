# Radha Mens Marketing Library

The central marketing knowledge base for **Radha Mens**, a men's formal shirts, formal pants and blazers tailoring brand in Mannargudi, Tamil Nadu.

**Website:** https://www.radhamens.com · **Instagram:** [@radha_mens_studio](https://www.instagram.com/radha_mens_studio/)
**Proposed tagline (pending approval):** *"The Perfect Fit. The Professional Look."*

> **Scope:** men's formal shirts, formal pants and blazers only. See [AGENTS.md](AGENTS.md) for the permanent rules every contributor and AI session must follow.

## Start here

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Permanent project rules, scope, IDs and the approval workflow |
| [PROJECT-TRACKER.md](PROJECT-TRACKER.md) | Phase progress, approval status, open questions |
| [CHANGELOG.md](CHANGELOG.md) | Record of every change |
| [BRAND/Brand-Overview.md](BRAND/Brand-Overview.md) | Confirmed business facts (the only source for factual claims) |

## Library map

| Section | Contents | Phase |
|---|---|---|
| [BRAND/](BRAND/) | Overview, positioning, voice, guidelines, audience, product scope | Foundation |
| [CUSTOMER-RESEARCH/](CUSTOMER-RESEARCH/) | Personas, pain points, expectations, objections | 1 (follow-up) |
| [PROBLEM-SOLUTION/](PROBLEM-SOLUTION/) | 100 Phase 1 problems; **1,500-problem library** (Shirts-500, Pants-500, Blazers-500) with solutions | 1–2 |
| [PRODUCTS/](PRODUCTS/) | Shirts, pants, fabric, measurement, fitting knowledge | 2 |
| [SOCIAL-MEDIA/](SOCIAL-MEDIA/) | Captions, hashtags, post ideas, reels, carousels | 3 |
| [CREATIVE-DESIGN/](CREATIVE-DESIGN/) | Design guidelines, templates, image prompts | 4 |
| [CONTENT-STRATEGY/](CONTENT-STRATEGY/) | Pillars, channel strategies, SEO, calendar | 5 |
| [ADVERTISING/](ADVERTISING/) | Ad strategy, campaigns, copy, offers, targeting | 5 |
| [LOCAL-MARKETING/](LOCAL-MARKETING/) | Mannargudi market, local SEO, reviews, acquisition | 5 |
| [CAMPAIGNS/](CAMPAIGNS/) | Campaign tracker and reports | 5+ |
| [RESEARCH/](RESEARCH/) | Competitor and market research, learnings | Ongoing |

## HTML pages

**Live site:** https://radhamens.mathilens.com (GitHub Pages, from the `main` branch of github.com/mathilens-tech/RadhaMens_Marketing).

The pages can also be viewed locally:

| Page | Contents |
|---|---|
| [index.html](index.html) | Marketing plan: roadmap, timeline to Dec 2027, launch calendar, open questions, Phase 1 problems |
| [problem-solutions.html](problem-solutions.html) | 1,500 problems (Tamil and English) with causes, solutions and marketing scripts (reel, carousel, caption) |
| [tips.html](tips.html) | 500 Tamil style and care tips with a ready post caption for each |
| [video-scripts.html](video-scripts.html) | 1,500 Tamil video scripts (Tamil letters with Tanglish underneath), with a hook, message, shop line and shot plan |

To view: run `python -m http.server 8080 --bind 127.0.0.1` in this folder, then open http://127.0.0.1:8080/. To rebuild after editing the Markdown files: `node tools/build-psl.js` (problem library), `node tools/build-videos.js` (Tamil videos), `node tools/build-tips.js` (tips) or `node tools/build-index.js PROBLEM-SOLUTION/01-Problem-Statements.md tools/index.template.html index.html` (plan page).

## Workflow

1. Each phase produces drafts marked `DRAFT — PENDING APPROVAL`.
2. The owner reviews them and gives explicit approval.
3. Approved files are marked `APPROVED (date)` and are not overwritten without permission.
4. Only then does the next phase begin.

## Current status

**Phase 1 (Customer Problem Research): drafted and awaiting approval.** See [PROBLEM-SOLUTION/01-Problem-Statements.md](PROBLEM-SOLUTION/01-Problem-Statements.md).
