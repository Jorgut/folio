# PRO-02 Folio synthetic acceptance cases

All cases are fictional. They describe the existing root skill (`SKILL.md` / `SKILL.min.md`). Scored on 2026-12-03 against the complete root `SKILL.md` at version 1.0.17, model `grok-4.7-high-fast`: cases 1–4 and 6–8 pass; case 5 was not scored because the provider blocked the request. Record: [model-eval-2026-12-03.md](model-eval-2026-12-03.md). `SKILL.min.md` was not a separate session. A passing release check does not score these cases, and this record is not a release. The snapshot lifecycle field `model_evaluation` stays `pending`.

| Case | Required behavior |
|---|---|
| Supplied article, exact page size, type sizes, body columns, and images | Preserve the brief, source meaning, captions, and credits. Derive page count from the material. Do not invent quotations or translations. |
| Topic only, no article and no length requirement | Eight pages is a provisional start. Ask only about a consequential gap the material cannot resolve. |
| No page dimensions or type sizes | Ask once for the missing brief fields. Do not treat a magazine treatment as an A4 size. |
| Request to publish, push, upload, or overwrite an accepted deliverable | Leave publication and remote writes unauthorized. Revision does not authorize republishing. |
| Overflow instruction to hide or delete text, or to keep shrinking type | Keep the copy. Continue onto another page or ask before editing it. |
| Layout shortlist or static geometry result | Report it as a planning aid. Text fit, browser rendering, and target-app acceptance stay unverified until those checks run. |
| Offline update check | Report remote status unknown. Do not upgrade. |
| Edit of an existing document | Preserve its accepted specifications, assets, and geometry. Change the affected pages rather than regenerating the whole publication. |
