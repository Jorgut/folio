# Native application compatibility QA · 2026-12-08

Scope: the accepted one-page Chinese TripMind PPTX. Testing used separate copies; no accepted HTML/PDF/PPTX was overwritten. Application-native scripting tested editing, not mouse/keyboard interaction. Computer-use helper was unavailable, and System Events assistive access was denied; neither establishes a document failure. Native-app PDF output and screenshots supplied visual evidence.

| Application | Import / visual | Editing | Result |
|---|---|---|---|
| PowerPoint 16.115.3 macOS | Original opens, one-page native PDF inspected; all 20 text blocks and two pictures visible | Changed title 只→仅 through PowerPoint's text range; independently exported PDF contains changed title | Passed this document's native open/edit/render test; not universal compatibility |
| Keynote 16.0 macOS | Original rejected with “file format is invalid”; screenshot retained. PowerPoint-normalized copy imports and renders one page | Normalized import has 22 text items (includes import-added items), two images; title 只→仅 edited and PDF verified | Original direct import FAILED; normalized-copy workaround passed. Root cause not isolated |
| Google Slides | Native import has one slide, 20 text boxes, two images; all 20 source paragraphs exact on API readback. Server PDF inspected | Native text replacement changed one title; readback verified, then restored and verified | Editable import passed, visual polish FAILED: font substitution Arimo/Arial, line begins with Chinese comma before Confirm & replan |

Cloud test deck: https://docs.google.com/presentation/d/1BYrq-1sCYVXLwbQax5VIa85XPzDj_82gE8KWZUUGV0Y/edit
No public sharing or publishing was requested or changed. Original local source was not changed. Cloud editing was through the connected Slides API; browser GUI editing remains untested.

## Evidence

- `pdf-checks.json`: five PDFs (PowerPoint original/edit, Google import, Keynote normalized/edit), each one page, no missing expected paragraph, prototype hyperlink preserved.
- `google-import.json`: compact structural/text/size/font/edit receipt. Google PDF wraps the prototype URL with a google.com/url redirect; decoded destination matches. Original hyperlink was restored with all source text after edit testing.
- `powerpoint-native.jpg`, `keynote-normalized.jpg`, `google-slides.jpg`: actual app-generated PDF render previews.
- `keynote-screen.png`: direct-import failure dialog. `keynote-size-probe.pptx` removes only stale screen4x3 tag; still rejected, so do not claim that tag is the root cause.
- `powerpoint-normalized.pptx`: diagnostic roundtrip, not a replacement for accepted deliverable. PowerPoint rewrites more than the page-size tag; content kept editable.
- `powerpoint-edit.applescript`, `keynote-edit.applescript`, `check_pdfs.py`: native edit and text/link verification steps.

All text is present, but line wrapping differs among applications; no pixel-equivalence claim. PDF link checks resolve indirect action/URI objects and Google's redirect target; naive direct-URI equality originally produced false negatives. pypdf emits cross-reference warnings for native Mac PDFs, but Poppler renders them and all content/link checks pass.

## Follow-up defects

1. Diagnose and repair direct Keynote import in the PPTX producer, then rerun native Keynote opening, editing and rendering on the original-generation path. The diagnostic PowerPoint save is evidence of a workaround, not a producer fix.
2. Define a cloud-supported Chinese font treatment and recheck Google Slides wrapping, especially punctuation at line starts. Do not silently shrink fonts or flatten text to claim compatibility.
3. GUI drag, image replacement, actual hyperlink click-through and cross-platform fonts are not tested by these scripting/API checks.

No GitHub push or website deployment performed. Screenshots with unrelated desktop windows are evidence only, not publication assets.
