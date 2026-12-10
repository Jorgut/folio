# Folio compatibility corrections · 2026-12-08

This corrects the initial native-app report without replacing its historical evidence. Accepted original files remain unchanged. New compatible PPTX and app renders are separate deliverables. No GitHub push, website deployment, public sharing, dependency installation or security-setting change.

## Keynote

Original source failed native Keynote 16.0 import using a proper file alias; the newly generated file succeeds directly. The producer now registers the existing notes-master relationship in `p:notesMasterIdLst`, in schema order after slide masters and before slide IDs. Speaker notes and attribution are retained. Package comparison proves the only changed member is `ppt/presentation.xml`, and removing the new registration restores its exact original XML. Slide XML, shapes, point sizes, dimensions, pictures and notes are byte-identical. No PowerPoint roundtrip is needed.

Diagnostic correction: the first AppleScript harness passed POSIX file descriptors without resolving aliases. It rejected a byte-identical copy of the known-good control and produced sandbox/bookmark errors, so those intermediate probe rejections do not isolate XML or ZIP causes. A file-alias harness accepts that control. Do not ship speculative ZIP flags/padding, printer-settings removal, group transforms, notes deletion or page-size changes from those probes. The smallest verified producer repair is notes-master registration only. See `register_notes_master.py` and `test_notes_master.py`.

Upstream corroboration, not sole proof: [python-pptx notes-master registration report](https://github.com/anthropics/skills/issues/1167). A [separate notes color-map issue](https://github.com/jgm/pandoc/issues/11935) was investigated; this sample already contains its notes color map, so no such fix was applied.

## Google Slides

The corrected producer's PPTX was freshly imported. `cloud_typography.py` generates an idempotent native Slides patch from a fresh API readback and this sample's shared geometry:

- Set 20 native paragraph frames to Noto Sans SC; API and embedded PDF font verified.
- Keep every source character and point size unchanged. No extra invisible characters, paragraph splitting, auto-shrinking or rasterization.
- Only two observed problem body frames use 95% of the original width (480→456 CSS px / 360→342pt); left anchors, heights, images and other frames remain unchanged. This removes the comma line start and one-character tail in this page. It is a sample-specific cloud adaptation, not a universal 95% rule.
- Readback verifies 20 exact source paragraphs, two images, one slide; native API title edit/readback/restoration succeeds.

[Corrected native Google Slides QA copy](https://docs.google.com/presentation/d/18WHxNeq5k278YztmmGgtTORxZvwoG31mTxGe8BCjPig/edit). The earlier QA deck remains historical. No sharing permissions were changed.

**PDF limitation:** Google's Noto font PDF encodes some glyphs as compatibility radicals/ligatures and alternate dash/slash characters (including ⻅ instead of 见). Native Slides text is exact, but PDF plaintext is not code-point exact. Coverage checks explicitly disclose NFKC and observed glyph mappings; they are not evidence of exact PDF-copy fidelity. Use the original browser reading PDF when exact plaintext is required. This issue remains recorded; do not claim all-output text equivalence.

## Regression evidence

| Check | Result |
|---|---|
| Notes helper | 2 unit tests: no-notes no-op; correct relationship/order, notes and geometry preserved, repeated calls unchanged |
| Package change | Exactly one added notes-master registration; slide content unchanged |
| Format verifier | 5/5 cases: accepted good file; rejected changed text, wrong font size, missing picture, missing notes registration |
| PowerPoint 16.115.3 | Corrected generation opens; one-page PDF contains all 20 blocks; native title edit rendered and checked; prototype link preserved |
| Keynote 16.0 | Corrected generation opens directly; one-page PDF contains all 20 blocks; native title edit rendered and checked; two independent images and prototype link preserved |
| Google Slides | Fresh corrected import, exact 20 native texts/point sizes, Noto Sans SC, native edit/restore, actual PDF visual review; no tested prohibited punctuation starts |
| LibreOffice 26.2.5.2 | Corrected PPTX independently renders, preserves text, dimensions, link, file-level edit probe |

Native tests use application scripting/API; they do not establish GUI mouse interaction, image replacement, actual link click-through, Windows behavior, universal Unicode rules, print readiness, or pixel-equivalent output. Keynote warnings are not counted or claimed absent merely because the Warnings panel has no selected document. All QA presentation documents opened by the final regression are closed without saving edits; existing user apps are left running.

Evidence: `native-regression.json`, `google-regression.json`, `formats.json`, `verifier-tests.json` and preview JPGs. Corrected native generation lives alongside the accepted original, not over it. Disposable intermediate diagnostics remain in the local working directory as process evidence and are not included as public preview assets.
