# Concept-led art direction (V1.1 development)

## Routing
Content-led is the existing publication workflow: preserve supplied copy, page jobs, geometry, reading order, and export QA. Concept-led is for posters, covers, campaign key visuals and bounded visual-identity experiments where visual concept drives composition. Mixed jobs: lock copy and delivery constraints first, then choose a concept for relevant pages. Never restart accepted editorial work or silently change its format.

## Design receipt
Record purpose, audience, exact text, canvas and units, hard constraints, concept sentence, one visual mechanism, style family, font roles and fallback, geometry, palette/material, generation route, source/rights, intended editable output and acceptance evidence. For exploration choose a few distinct concepts, not cosmetic variants. User-delegated choices remain provisional until accepted. For AI Workshop, portrait 900x1200 is a provisional common benchmark; only visible text AI Workshop, no slogans, logos, CTA or decorative arrows.

## Orientation adaptation
Treat portrait and landscape as separate composition contracts, not resize presets. Record width, height, aspect ratio, safe frame, anchors, type scale, focal point and permitted crop for each. Preserve the approved original and semantic intent; independently reflow or reposition elements for the alternate canvas. Maintain glyph proportions, circle geometry, and legibility; never use nonuniform stretching. Use 4:3 landscape and 3:4 portrait as the current visual-library teaching pairs, not mandatory project dimensions; 16:9, 9:16, print trim and other ratios require their own brief. Do not export unrequested orientations in production. For reusable reference libraries, explicitly identify orientation variants, link to both, and check ratio, intended crop, text bounds and actual rendered appearance separately. A source-level ratio pass is not visual acceptance.

## Production routes
- Vector composition: exact typography, modular geometry, repeatable layout; preserve text and shapes.
- Creative coding: specify mathematical field, bounds, sampling, seed if stochastic, algorithm and version; save source and deterministic output.
- Parametric graphics: creative coding subset driven by explicit geometric parameters; change one parameter and document effect.
- Image generation: for photography, sculptural or material imagery not justified by vectors; use exact brief and reference provenance, record model/settings where available. Do not claim generated imitation of a flow field is a computed field. Keep typography editable separately where feasible.
- Hybrid: state which parts are raster and vector. Never claim raster tracing recreates native editable structure.
Use only relevant references and existing typography/color/layout/export resources; no forced style or decorative layer.

## Critique gates
Hard failures: wrong/missing copy, unrequested additions, illegible/clipped required text, unsafe geometry, unavailable requested editable source, unreviewed third-party assets, false algorithm or render claims. Exceptions for deliberate cropping require a receipt and retained legibility. Score 0–2 independently for concept coherence, typographic hierarchy, composition/negative space, purposeful color/material, and distinction from other concepts. Each needs a reason from rendered evidence, not a prompt. A proposed review threshold is 8/10 with no zero and no hard failures. Human art-direction approval is distinct from automated checks.
Anti-generic review: ask what each visible element contributes; remove it if redundant. Reject default tech iconography, arbitrary gradients, random dashes, generic cards or ornamental arrows when unrelated to the concept; do not ban them when functional. Test a thumbnail and full-size render, inspect text bounds/font substitution, crop and contrast. Record limitations; do not score aesthetics from SVG syntax. Use existing Folio export QA for requested formats; defer app usability checks to the existing Design Roundtrip QA workflow, UI interaction audits to UX Audit rather than duplicating them.

## Audit snapshot
Baseline main b78a3ac7aeda61adcc38e84c3030e144aa176811; SKILL.md 1.0.17.
- design/style-guide.md: 10 styles with fixed presets; reuse as starting points, taxonomy adds independent axes and avoids treating preset as mandatory.
- engines/layout-engine.md: geometry/bleed/portfolio rules; legacy slide-centric forced asymmetry, repetition and overlay conflict with content-first root instructions. New path inherits geometry, not slide rhythm.
- engines/typography-engine.md: font pairing, confirmed sizes, CJK and text fit; add classification and experimental letterforms without duplicating microtypography.
- engines/color-engine.md: palette tokens, deck semantics, 60/30/10 heuristic; not a hard constraint for posters; preserve legibility.
- engines/visual-effects-engine.md: browser effects and print fallbacks; static algorithmic source is a different concern, not a new effects engine.
- references/authoring-workflows.md: extensive portfolio/text/export QA; reuse, add concept-specific critique only.
- references/publication-brief.md and content-layout-selection.md: preserve for content-led; concept-led needs a single-surface brief.
- package.json: playwright, pptxgenjs, pdf-lib, fig-kiwi; benchmark adds no packages. LICENSE: MIT.
This is a targeted document audit, not a full tree/runtime audit. Local clone was blocked by DNS; inspect all scripts, release metadata and legacy tests in a full checkout before release. Do not update version/manifest or publish yet.

## Source and rights register
Accessed 2026-12-14. Original synthesis, not copied specimens, templates or code.
- Poster House, The Swiss Grid: https://swissgrid.posterhouse.org/ ; historical context; no image reuse.
- Cooper Hewitt, A Harmony of Contrasts: https://www.cooperhewitt.org/2018/08/05/aharmonyofcontrasts/ ; history; no image reuse.
- MyFonts, Typeface Classification Guide: https://www.myfonts.com/pages/fontscom-learning-fontology-level-1-type-anatomy-type-classifications ; classification varies across systems; no text or fonts copied.
- W3C SVG 1.1: https://www.w3.org/TR/SVG11/ ; technical reference for vector primitives, gradients and text, not copied code.
- Daniel Shiffman, The Nature of Code: https://natureofcode.com/credits/ ; attribution/share-alike terms apply to adapted material; reference only, no adaptation or code imported.
- SIL OFL FAQ: https://openfontlicense.org/ofl-faq/ ; inspect exact font package and license before bundling or embedding. Benchmark uses system font family references only; no font binaries redistributed. Actual font substitution is renderer-dependent.
- User reference images: inspiration only, not committed to public repository.
New original code and documentation follow repo MIT; third-party licenses are not relicensed. Historical and technical taxonomy entries beyond the above sources are working design vocabulary, pending deeper source-by-source review.
