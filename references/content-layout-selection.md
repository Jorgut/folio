# Content-to-layout selection

## Intake and Selection Receipt

First resolve the [publication brief](publication-brief.md): destination, canvas dimensions/unit/orientation, type sizes/unit by role and body columns. Preserve these in the selection receipt as hard constraints. A candidate matching orientation and image count still fails if it needs different body type or columns; adapt or create a new composition instead.

For a supplied article, make a concise page plan before composition. Record source section/paragraph IDs, text role and approximate length, image IDs with dimensions and crop constraints, page job, reading direction, selected structure, why it fits, and required adaptations. Link every required source block to a page or continuation. This is a traceability record, not permission to summarize an article without asking.

Separate hard constraints (complete copy, no-crop image, language direction, page format, chronological order, comparison relationships, caption/credit) from preferences (style, whitespace, approximate picture share). Reject a candidate that violates a hard constraint before comparing its appearance. Word/character counts are planning signals, not evidence of actual font fit.

## Small Candidate Set

| Material / page job | Start with |
|---|---|
| Continuous article, text-led opening | `portrait-magazine-essay`, `editorial-opener` |
| Continuous body reading | `editorial-longform-feature` continuation; L12 for landscape reference reading |
| Section plus wide image | `editorial-image-break` |
| Narrative plus genuinely secondary modules | `editorial-modular-rail` |
| Dense facing-page investigation | `magazine-investigative-feature` |
| Image-first single-page article | `portrait-social-feature`, `portrait-image-led-a4` or `portrait-adaptive-article-3x4`, according to destination |
| Essential uncropped square lead image | `portrait-image-cover-pair`, with complete body continuation |
| Visual opening with short copy | `portfolio-opener-hero-rail`; L09-A/L09-B for a ratio-partition chapter |
| Evidence with supporting details | `interior-proof-1plus3` or L03; subject matter remains user-defined |
| Explained gallery / mixed ratios | `caption-rail-gallery`, `controlled-masonry-gallery` |
| Comparison / process / data | L02/L35, `strip-narrative-process`, or the relevant native semantic structure |

These are starting candidates, not an exhaustive machine ranking. Read only their specifications. Reuse the previous selection for unchanged continuation pages. Inspect actual images rather than inferring their subject or crop safety from filenames.

## When to Create an Original Layout

If no candidate preserves the article and assets at readable size, identify the reason (for example synchronized bilingual notes, unusual uncropped panorama, footnotes tied to illustrations, or a fixed publication format). Design the necessary hierarchy and regions directly. A changed color or caption position is an adaptation, not a new structural family.

Record a project-local ID and contract: canvas, trim/safe/content frames, columns and gutters OR explicit partition ratio, baseline/line-height intent, source-block mapping, image fit/focal point, caption and footer regions, overflow/continuation rule. Generate guides from that contract. Produce one difficult page and its stress case before applying it across the article.

Compare reuse/adapt/new honestly: name the winning reasons and rejected hard constraints, not an unsupported “best match” score. A new original composition is part of completing the brief; adding it to the reusable public library requires separate review and authorization.

## Executable Planning Shortlist

Run `node <SKILL_ROOT>/scripts/layout-selection.mjs BRIEF.json`. Examples are in `examples/content-selection/`. The brief describes one page job, not an entire article forcibly fitted onto one page. Supply:

- `job`: opening, reading, section, gallery, process or comparison.
- `direction`: horizontal-ltr, vertical-rl or vertical-lr.
- `canvas`: positive width/height in the same unit.
- `blocks`: unique source IDs and complete `text` strings.
- `images`: unique IDs, positive width/height and explicit `fit` (contain or crop).
- Optional `requiredFeatures`: hard requirements not covered by base geometry; these conservatively require original design until a reviewed profile supports them.
- Optional `allowContinuation`: true permits a cover-plus-body sequence.

The first ten planning profiles cover common structures only. Unsupported directions/features return `original-required`, which is a handoff to the authoring workflow, not a claim that Folio cannot design that material. Scores describe shortlist preference, not probability, aesthetic quality or measured text capacity. All candidates require actual rendering. Source IDs/counts are retained for later page mapping, not proof of delivered content coverage.

Use `node <SKILL_ROOT>/scripts/profile-stages.mjs PLAN.json NEW-REPORT.json` for explicit command-stage timing. The example plan measures selection, offline checking and unit tests only. For a real project, add authorized authoring/render/export/QA commands separately. Inspect commands before execution; output captures may contain private copy. Reports refuse overwriting an existing file. A successful command or an existing output does not establish visual quality, freshness or target-app compatibility.

## Final Acceptance

- All required paragraphs, images, captions and credits are accounted for without duplication or omission.
- Reading order and image-text relationships remain meaningful.
- Real text fits at intended final size; long headings/credits have an explicit overflow plan.
- Picture treatment respects complete-view versus crop requirements; frame and guide geometry agree.
- Each requested format is rendered and its editability/compatibility status is stated separately.

## Case decision previews

When a portfolio fragment needs to explain what changed, why and how to experience it, first verify the current case, original assets and actual prototype action path. Treat project state notes as dated evidence, not a substitute for the current UI. Keep facts, screenshot evidence and author interpretation distinguishable; report mismatched labels or missing actions without silently changing the source project.

Use a small same-content experiment before expanding: an existing relevant Folio structure as the baseline, a screenshot/short-explanation pairing, and a relationship/process-led alternative when the relationship warrants it. Preserve core copy, image sources, crop provenance and prototype destination; record additional diagram labels separately. Do not spend on a whole deck or admit a new library family merely to choose a fragment.

- Prefer a diagram when sequence, dependency, scope or state is the actual question. Name what each connection/status means; distinguish a proposed state from an applied one. Do not draw an algorithm or causal claim the source cannot support. One clear flow can be enough; simple ordered steps are not automatically a branching flowchart.
- Prefer screenshots with adjacent short explanations when the question is where the decision appears in the interface or which control enacts it. Show the relevant region at a readable size, retain a full-size original and explain any crop. A diagram cannot prove a real control exists. Native UI microcopy may remain small on phones; provide the key explanation as real text rather than pretending all screenshot text is legible.
- For mobile, inspect actual narrow widths without scaling the desktop board. DOM and visual order should agree: claim → corresponding evidence → next claim, or vertical process → scope → evidence. Keep chronology, labels and the prototype entry explicit. Check loaded images, body clipping, horizontal overflow, keyboard links and screenshots; geometry passing alone is insufficient.
- Compare text density, scroll length, crop/connection maintenance and measured authoring/rendering cost. Separate generation time from design labor. Ask uninvolved readers to explain what changed, why and where to try it before claiming comprehension gains; author walkthroughs are not reader-test results.

The bounded [TripMind comparison](../examples/tripmind-local-replan/index.html) retains a two-column baseline and two alternatives, with [facts, selection rationale and measured limits](../examples/tripmind-local-replan/README.md). In that example screenshot adjacency is the provisional recommendation for demonstrating interface decisions; the process alternative better foregrounds change scope at the cost of more phone scrolling. This is a reusable selection method, not a universal winning layout or a reason to add a new dependency. Inspiration: [Diagram Design](https://github.com/cathrynlavery/diagram-design) for semantic relationships and [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) for previews before expansion; their full workflows are not imposed on every Folio task.
