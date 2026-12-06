# TripMind: one decision, three compositions

2026-12-06 · Folio-only study. No altnvision source changes, publication or deployment. English is retained from the existing case; the comparison UI is Chinese. Open `index.html` directly, or serve this directory over local HTTP. No remote fonts, libraries or runtime assets are required; only the explicit case/prototype links leave this example.

The user accepted direction A on 2026-12-06 and authorized syncing this Folio example and guidance to GitHub. That confirms composition direction, not measured reader comprehension or permission to replace the altnvision page.

| A — screenshot / explanation (accepted direction) | B — process / scope alternative |
|---|---|
| [![Paired screenshot preview](output/playwright/paired-1440.jpg)](paired.html) | [![Process preview](output/playwright/diagram-1440.jpg)](diagram.html) |

## Scope and brief

One narrative fragment: fuzzy preference → visible rules → D3–D4 proposal → traveller confirmation. Not a complete case or deck. Responsive reading page, CSS px, max content width 1184, 24px desktop outer padding, 20px phone padding, 32px column gutter; desktop baseline/A use 5:7, phone uses one column. Body 18px desktop / 17px phone, process copy 17px, caption 14px, CTA instructions 16px; headings 56px maximum / 38px phone. This is a web fragment adapted from the existing case context, not an A4 publication or fixed slide size. All versions share these tokens and complete core copy, plus the same two screenshots.

Baseline follows Folio `case-study-2-column-board`: explanation left, complete screenshots stacked right. A adapts that structure into two adjacent explanation/evidence rows. B adapts `strip-narrative-process`: four ordered stages, followed by explicit day status and screenshot evidence. No new public layout ID or exporter was added.

## Verified facts and boundaries

Read-only sources checked: [current case](https://altn.vision/projects/tripmind), [Web prototype](https://altn.vision/projects/tripmind-demo/web.html), local `altnvision/projects/tripmind.html`, its referenced screenshots and TripMind project state. Both public URLs returned HTTP 200. The downloaded public case and local case SHA-256 match at inspection: `d228c3129e15ceccf129264818e9d6bd1f18f8d962cd1cff917050429b82cab5`. Source image dimensions/hashes and derivative crop rectangles are in `assets.json`.

The older TripMind state file still mentions withdrawn device experiments; use the current case and rendered prototype for this fragment, not the global project index's old Duo description. No device, performance or business claims are introduced here.

Actual public prototype walkthrough in an isolated browser:

1. `Change D3–D4` opens the Agent sidebar. It is **not** the rule-dialog entry.
2. Close the sidebar; `Translate →` opens four rules: crowd lower, local higher, nature higher, budget unchanged. The modal explicitly protects D1–D2 / D5–D7 and replans D3–D4.
3. `Confirm & replan →` opens the proposal, with a D3 sunrise and D4 later start / shorter walk; both `Keep current` and `Use this plan →` are visible. The latter was clicked and the applied plan showed `D3–D4 updated · 5 days protected`.
4. No visible Undo was found in the applied-state snapshot. The case's Apply/v3/Undo prose is not fully aligned with this UI, so the fragment does not promise a version number or Undo. The case also mentions road-time limits, but road time is not one of the four visible modal rules; it is not added to this figure.

This is a self-initiated concept with planning estimates, not live booking inventory. Maya is a scenario persona, not a research participant. Survey/remote-task metrics and commercial assumptions are outside this fragment. Two console errors occurred on the external prototype: HTTP 404 for `/api/agent` and `/api/trips/xinjiang`. These are external findings, not a failure of the Folio samples. No changes were made to fix the prototype.

## What was learned from the requested references

- [Diagram Design](https://github.com/cathrynlavery/diagram-design/blob/main/skills/diagram-design/SKILL.md) separates the relationship being explained from its graphic type and asks whether a diagram adds more than prose. Its [Steps reference](https://github.com/cathrynlavery/diagram-design/blob/main/skills/diagram-design/references/type-steps.md) distinguishes an ordered method from a timed timeline or branching flowchart. B uses a simple ordered process, not an invented decision algorithm; date cells encode protection/change status, not real elapsed time. One accent marks review and affected days; labels carry meaning without color.
- [Frontend Slides](https://github.com/zarazhangrui/frontend-slides/blob/main/SKILL.md) makes visual previews before expansion. Here the user requested exactly two alternatives plus a baseline, so the study keeps those three previews and does not apply its full-deck, fixed-stage, three-style or deployment workflow. The useful transfer is same-content comparison before expansion, not copying a visual preset.

No upstream code or example art was copied. The original case's screenshot blue remains evidence, while Folio explanation uses the existing restrained paper/ink treatment. Diagram Design was researched, not installed as a new runtime dependency.

## Comparison and adoption basis

| Version | Desktop words¹ | 390px page height | Main advantage | Main cost |
|---|---:|---:|---|---|
| Baseline | 269 | 2559px | Complete screen context | Reader must map continuous explanation to separate screenshots; native UI text is tiny on phone |
| A / paired | 273 | 2580px | Each decision sits next to the actual relevant UI | Two verified crops, caption mapping and responsive interleaving |
| B / diagram | 292 | 2985px | Sequence and protected scope are explicit, independent of UI detail | More labels/states; 405px additional phone scroll versus A |

¹ Visible English main-text whitespace tokens, including headings, captions, CTA and boundaries; not a readability score. Core blocks are identical. The extra B text labels the process scope; do not misrepresent the visible totals as exactly equal.

**Recommend A for this fragment**, provisionally: the question is how a design decision appears in a working interface. A preserves the actual modal controls and aligns their explanation locally. B is useful if the reader's primary difficulty is understanding state, dependency or impact scope. A screenshot remains necessary evidence in either case. The baseline is not deliberately broken; it retains real copy and full images, but has weaker proximity.

Author walkthrough questions:

- What happened? Headline and review step name D3–D4; B additionally labels all seven days.
- Why? The same rationale explains why proposed changes must be inspectable before commitment.
- Where can I try it? All versions have an above-fold prototype link and a concluding CTA with the verified action path.

These are author assessments, **not human comprehension results**. Before adopting on the website, ask an uninvolved reader to explain which days can move, why confirmation comes later and where to try the change. Record their actual answers/errors; do not turn author confidence into fabricated success rates or reading-time claims.

## Validation and measured production cost

The comparison landing page also passed 1440/390/320px checks: all three preview links/images are present, no horizontal overflow; keyboard Tab reaches a real link. The local HTTP service and both isolated browser sessions were closed after verification. The static deliverables can be opened directly from disk.

`output/playwright/qa.json` records nine combinations: baseline/A/B × 1440, 390, 320px. All load both images, preserve the shared source blocks, have no horizontal overflow or clipped body text, keep the correct prototype URL and produce no page errors or external requests. Desktop/mobile screenshots have been visually reviewed. B changes its flow to a single vertical sequence; day cells remain D1→D7 in DOM/visual order. A becomes text → matching image → next text → matching image. Main text remains 16–20px, not uniformly scaled down from desktop. Native screenshot microcopy is still small on phones: explanations reproduce the relevant meaning, and full-size evidence links remain available; do not claim every pixel is readable at fit width.

Build receipt: shared three-variant generation and four JPEG derivatives took **0.073s** on this machine with Python/Pillow already installed. Final nine-case browser batch took **0.791s**, using an already-running browser/local server. These figures exclude source review, browser launch, screenshot inspection and authoring. Shared authoring/QA iteration was observed from 10:08:49 to 10:16:42 UTC (7m53s) before the final report and repository integration; this interval is not separable per variant and includes tools/waiting. No per-variant design labor figure was measured. Initial CLI `npx` resolution stalled; invoking the already-installed same CLI resolved the tooling delay. One QA-script correction removed an unavailable `require` from the CLI runtime. Neither was a layout failure.

Concrete maintenance surface: baseline 46 main DOM nodes, A 47, B 73; all reuse the same stylesheet, fact blocks and two source images. B adds process semantics, seven status cells and mobile direction rules; A adds crop verification and pairing. Those are measurable structures, not a claim that node count predicts engineering hours. Asset package is under 1 MB; no new application dependency was introduced.

## Reproduce or extend safely

`build.py` requires Python + Pillow and accepts an explicit original image directory; it has no developer-specific paths. Use a new output directory to preserve the accepted sample:

```sh
python3 build.py --asset-root /path/to/altnvision/images/projects --output /tmp/tripmind-new-preview
```

It generates three HTML files, shared `content.json`, derivative images and provenance. Copy `study.css` next to generated HTML. The comparison/report/QA artifacts are retained here; the builder does not regenerate them. `verify.js` is a Playwright CLI `run-code --filename` snippet: serve this folder at loopback port 4391, run the CLI from this directory, and ensure `output/playwright/` exists. It returns JSON; save the Result as the receipt. It reads no remote prototype content and performs no business writes.

No PPTX/PDF was requested; none was silently generated. The initial experiment did not publish anything. The later authorized GitHub sync includes only this Folio study and its guidance; it is not a website deployment or versioned release. Existing IDML edits in the Folio checkout were left intact.
