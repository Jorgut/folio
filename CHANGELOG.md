# Changelog

All notable changes to Folio should be recorded in this file.

## Unreleased

- Resolve the Chinese sample’s Google PDF character-copy regression with a measured Arial/fallback profile and strict dual-extractor checks; preserve the prior Noto PDF as a failing fixture instead of normalizing changed characters into a passing result.

- Repair the Chinese sample’s native Keynote import by registering its notes master; add producer/verifier regressions and a bounded Google Slides typography adaptation, with separate native-text versus PDF-copy fidelity evidence.

- Refine horizontal mixed-text rules against CLREQ with explicit punctuation/line-edge exceptions, source-versus-policy traceability and boundary fixtures; fix the HTML sample's soft nowrap protection after text-size changes.

- Add Chinese microtypography guidance and a same-text HTML comparison: separate visual spacing from source characters, use bounded phrase protection, and validate each delivery format independently.

- Add a PRO-02 source snapshot check for the existing skill. It copies an allowlisted directory outside the repository and leaves version 1.0.17, packaging, submission, and publication unchanged.
- Add the bounded TripMind portfolio decision study: existing two-column baseline, accepted screenshot/explanation direction A, and a process/scope alternative, with responsive screenshots and fact/QA receipts.
- Extend content selection with evidence-versus-diagram guidance and mobile reading-order checks; preserve the difference between author walkthroughs and reader-tested comprehension.

- Clarify conversational continuity: follow-up edits do not need another skill invocation; preserve accepted specifications without treating unrelated tasks or publication as implicitly authorized.

- Add publication-brief confirmation before layout selection: destination, explicit page dimensions and units, type roles/sizes/units, and body columns.
- Separate magazine styling from social/print canvas requirements; preserve fixed type and columns through continuation and format-specific QA.
- Remove the typography engine's mandatory title/body size multiplier. Planning shortlist and web-editor support are not overstated.

## 1.0.17 - 2026-10-03

- Added an optional Codex `UserPromptSubmit` hook for explicit `/folio` and `$folio` calls; it checks the version and asks before any upgrade
- Simplified README entry content and surfaced the current editorial sample and wireframe library without mislabeling older screenshots as current renders
- Documented Codex hook setup and the remaining need for actual rendered page screenshots

## 1.0.16 - 2026-10-03

- Let the update check report a successfully fetched remote version even when its optional cache cannot be written

## 1.0.15 - 2026-10-03

- Added a ten-page, multi-domain editorial sample and three clearly separated landscape layout studies with local image assets and source credits
- Made wireframe guides construction-only by default; clarified cross-column highlights, image bleed and crop, shared facing-page folio baselines, and rendered QA requirements
- Require the cached update check at the start of every Folio task, report unavailable checks, and keep installation changes behind user confirmation

## 1.0.14 - 2026-10-03

- Reworked all 19 reference wireframes so bleed, trim, safe, and content guides remain distinct and content stays inside the intended frame across responsive sizes
- Fixed compressed moodboard cells, overlapping swatch labels, undersized deliverable image fields, and redundant contact-sheet labels
- Added a multi-viewport browser and screenshot QA gate covering pseudo-element labels, nested cells, image-text overlap, and clipping

## 1.0.13 - 2026-10-03

- Added the `magazine-investigative-spread` family and `magazine-investigative-feature` template
- Added thesis opener, dense multi-column reading, and image-evidence facing-spread wireframes
- Used Lorem Ipsum to demonstrate body-copy flow and documented placeholder, gutter, safe-area, and final text-fit rules
- Updated taxonomy, layout engine, full/minimal skills, README, preview sheet, and release metadata

## 1.0.12 - 2026-10-03

- Corrected the editorial-longform preview so all page content stays inside the visible content boundary
- Removed bleed-mode labels from inside the editorial page frames and moved the mode to the external variant headings
- Clarified the content-line inset in preview geometry; all three wireframe variants use no bleed

## 1.0.11 - 2026-10-03

- Added the `editorial-longform` layout family for continuous articles, studio viewpoints, and optional bilingual features
- Added three portrait-page wireframe variants: opener, image break, and modular rail
- Added placeholder-only preview renders and documented page pacing, language pairing, responsive reading order, and text-fit constraints
- Updated the full/minimal skills, layout engine, README, and release metadata

## 1.0.10 - 2026-10-03

- Added a Text Layout QA workflow for dense, table, bilingual, and long-deck slides
- Added severity rules for clipped text, excessive shrink-to-fit, footer collisions, long CJK/Latin lines, and weak text rhythm
- Clarified that package integrity or font policy checks alone are not enough when native slide text rendering was not visually inspected
- Updated the minimal skill and typography engine so text-fit review is part of the delivery gate

## 1.0.9 - 2026-08-10

- Added a formal bleed/trim/safe/content line system to the Reference Layout preview sheet
- Added five required bleed modes: `no-bleed`, `soft-bleed`, `edge-bleed`, `full-bleed`, and `print-bleed`
- Added per-template recommended bleed modes and visible `bleed_mode` labels in `reference-layouts/previews/index.html`
- Updated `SKILL.md`, `SKILL.min.md`, `reference-layouts/taxonomy.md`, `reference-layouts/templates.md`, and `engines/layout-engine.md` so bleed behavior is part of the layout contract

## 1.0.8 - 2026-08-10

- Added `reference-layouts/catalog.md`, a full observed catalog of all 43 pins from the maintained Pinterest layout board
- Expanded the Reference Layout Library from 8 to 13 template families
- Added new template families: `layout-system-sheet`, `deck-contact-sheet`, `vertical-portfolio-stack`, `brand-guideline-board`, and `campaign-deliverables-board`
- Updated `previews/index.html` with the new full-template preview set
- Connected the full catalog to `SKILL.md`, `SKILL.min.md`, and `engines/layout-engine.md`

## 1.0.7 - 2026-08-10

- Added the initial Reference Layout Library under `reference-layouts/`
- Added `taxonomy.md` for classifying Pinterest/reference-board layouts into reusable structural types
- Added `templates.md` with 8 reusable portfolio wireframe families: hero opener, 2-column board, moodboard grid, caption rail gallery, split proof spread, strip narrative, dense presentation board, and controlled masonry gallery
- Added `previews/index.html`, a gray wireframe preview sheet for quickly reviewing the visual layout system in a browser
- Connected the template library to `SKILL.md`, `SKILL.min.md`, and `engines/layout-engine.md`

## 1.0.6 - 2026-08-10

- Added Reference Board Intake for the maintained Pinterest layout board: https://www.pinterest.com/jorgutyn/visualizationlayouts-%D0%BC%D0%B0%D0%BA%D0%B5%D1%82%D1%8B/layout/
- Added rules for extracting layout structure from external references: grid pattern, image hierarchy, spacing, alignment, whitespace, and page-type fit
- Clarified that external references must be translated into layout contracts and page planning, not copied as images, text, brand assets, or template details
- Added fallback guidance for Pinterest access, login, or incomplete loading cases

## 1.0.5 - 2026-08-09

- Added Architecture / Interior Portfolio QA Workflow covering manifest intake, layout contract, project page planning, ratio solving, global audit, visual regression reporting, and hard-stop conditions
- Made project/image manifest completion a required gate before portfolio layout work starts
- Added geometry verification requirements for figure bounding boxes, gaps, radii, footer safety, overflow, and HTML/PDF consistency
- Clarified that user-reported page issues must trigger whole-book scanning of the same problem class

## 1.0.4 - 2026-08-08

- Defaulted portfolio image guidance to square corners unless the user explicitly asks for rounded images
- Added image gap scale guidance: tight 12-14px, standard 16-18px, wide 24-32px
- Added cross-page project image-frame rules so opener and continuation pages align shared edges
- Added whole-deck audit guidance so one reported alignment issue triggers a scan across all project pages

## 1.0.3 - 2026-08-08

- Fixed `export-pdf.mjs` so the lightweight PDF output now paginates correctly as 16 pages
- Removed README and handoff references to screenshot assets that are not checked into this branch

## 1.0.2 - 2026-08-08

- Added explicit page-type guidance for portfolio and spatial proposal decks
- Added mixed-ratio image alignment rules so image groups must intentionally find edge or baseline alignment
- Clarified continuation-page requirements so follow-up pages always carry context

## 1.0.1 - 2026-06-30

- Update checks now show user-facing feature highlights before asking whether to upgrade
- Upgrade flow remains user-confirmed; no automatic silent update behavior
- Added `scripts/git-push-gh-auth.sh` for HTTPS GitHub push in non-interactive environments

## 1.0.0 - 2026-06-28

- Added cross-platform skill metadata and install guidance
- Added `SKILL.min.md` for prompt-only and low-context hosts
- Added `manifest.json` and `VERSION` as machine-readable release metadata
- Added update core scripts:
  - `scripts/check-update.mjs`
  - `scripts/self-update.mjs`
- Documented safe update behavior: check automatically where hosts allow it, otherwise fall back to first-use or manual upgrade
