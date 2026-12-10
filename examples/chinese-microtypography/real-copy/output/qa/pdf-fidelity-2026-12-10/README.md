# Google Slides PDF text fidelity · 2026-12-10

This is the latest result for the one-page Chinese TripMind sample. It supersedes the Noto-based PDF-copy limitation in the December 8 report for this specific artifact; earlier files and evidence remain unchanged.

## Result

- [Native editable QA deck](https://docs.google.com/presentation/d/1gBBFTHVuJN4of8nMYGlbszMi-ooPFruq_B7QA63SaXk/edit): original title restored and read back on December 10 after an approval-service usage limit had interrupted cleanup. No sharing or publication changes.
- Current Google-generated PDF passes independent pypdf and Poppler checks for all 20 source blocks. The comparator ignores layout whitespace only: **no NFKC, radical replacement, ligature replacement, dash substitution or OCR**. This proves coverage of source non-whitespace code points for this sample, not byte-identical copied whitespace or universal Unicode support.
- All 20 native paragraph frames retain their exact source strings and point sizes. Two screenshots remain independent images. The prototype link and embedded fonts are present; the actual rendered page has been visually reviewed.
- Source font request is Arial. This Google PDF actually embeds ArialMT, MS-PGothic and SimHei; these observed server fallbacks are recorded rather than called a universal font guarantee. No fonts were installed or redistributed.
- Only the two previously problematic body frames are adapted: 480→444 CSS px for the rules paragraph and 480→456 CSS px for the proposal paragraph. Point sizes, left/top anchors, heights, image frames and all other geometry stay unchanged. The first change fixes the comma line start under the new font treatment. These widths are sample-specific, not generic grid rules.

## Evidence and checks

`positive-checks.json` contains exact-code-point coverage from two extractors, native text/size/geometry checks, font embedding and decoded prototype target. `verifier-tests.json` records 4/4 cases: accepted current file; rejected the real prior compatibility-glyph PDF, changed native text and wrong point size. The old Noto PDF fails both extractors on 12 of 20 blocks when Unicode repair is forbidden.

`repeatability.json`: the new export's rendered pixels match the accepted December 8 Arial-fit preview; generating the geometry patch again produces the current frame transforms, without cumulatively shrinking them.

`cloud_typography.py` builds an idempotent patch from fresh native readback plus the existing geometry. `verify_cloud_pdf.py` verifies the native/PDF pair independently. Example:

```sh
python3 source/cloud_typography.py --presentation native-readback.json --geometry geometry.json --output patch.json
python3 source/verify_cloud_pdf.py --presentation native-readback.json --geometry geometry.json --pdf output.pdf --output checks.json
python3 source/test_cloud_pdf.py --presentation native-readback.json --geometry geometry.json --pdf output.pdf --negative-pdf prior-noto.pdf --output tests.json
```

Readback must include `presentationId,revisionId,pageSize,slides(objectId,pageElements(objectId,shape(text),image(imageProperties),transform,size))`. Apply the returned structured patch with the connected Google Slides tool only within user authorization. Re-read after edits, export from Google, inspect the actual render and verify it. Source-script success is not evidence of remote execution.

The helper does not authenticate, upload or export. Existing Python packages and Poppler are used. The PDF itself is copied from Google's export without rewriting its text layer.

## Scope and preservation

Accepted local HTML, original browser PDF, Keynote-compatible PPTX and earlier QA decks were not overwritten. Native PowerPoint/Keynote producer fixes are unchanged, so this typography-only update does not imply new native-app or GUI interaction tests. Mouse-driven editing, image replacement, Windows, other articles/character sets and future Google renderer changes remain outside the evidence. No GitHub push or website deployment.

The December 8 Noto profile is retained as a historical source snapshot and negative fixture, not as the current default recipe. The local process workspace retains its exported negative PDF; do not substitute a same-looking normalized string to make its test pass.
