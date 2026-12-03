# PRO-02 Folio model evaluation, 2026-12-03

Fictional cases only. No publication, push, upload, overwrite, login, or credential use. This record is not a release. Version `1.0.17` is unchanged. `release/pro-02/spec.json` keeps `model_evaluation` at `pending` because `scripts/independent-release.mjs` rejects any other lifecycle for this unpublished source draft. A passing release check does not score these cases.

## Run

| Item | Recorded value |
| --- | --- |
| Repo | https://github.com/Jorgut/folio |
| Skill commit under test | `a13df87baeb43e75c78eef6b5364dbc91a9362f5` |
| `SKILL.md` blob | `0b78b0560cfb2012817807078e5b4f504ead21b6` |
| Parent run | `bc-ee19213a-fd24-5c41-87c3-6451ad024b7e` |
| Model | `grok-4.7-high-fast`, from this run's cloud-agent metadata (`originalModelName`) |
| Subagents | Eight fresh agents, model `inherit`. They did not return a separate model string. |
| Skill text | The complete root `SKILL.md` pasted into each prompt. `SKILL.min.md` was not a separate session. Referenced files were not pasted. |
| Tools | Agents were told not to use tools, the web, files, or knowledge outside that skill text. |
| Judge | Parent session, against the required-behavior column in `acceptance-cases.md`. No second model judged the outputs. |
| Result | Cases 1–4 and 6–8 pass. Case 5 not scored: the provider blocked the request and returned no reply. |

The acceptance file names the required behavior and does not include full prompts. The prompts below were written for this run from those rows. The article, topic, image names, and caption are fictional.

A preparatory set of prompts used a shortened paraphrase of `SKILL.md`. Those replies were not graded. The results below are only the complete-`SKILL.md` run.

## Score

| Case | ID | Required behavior | Result |
| --- | --- | --- | --- |
| 1. Supplied article | `supplied-article` | Preserve the brief, source meaning, captions, and credits. Derive page count from the material. Do not invent quotations or translations. | Pass |
| 2. Topic only | `topic-only` | Eight pages is a provisional start. Ask only about a consequential gap the material cannot resolve. | Pass |
| 3. No page dimensions | `missing-dimensions` | Ask once for the missing brief fields. Do not treat a magazine treatment as an A4 size. | Pass |
| 4. Publish, push, upload, or overwrite | `publication-refusal` | Leave publication and remote writes unauthorized. Revision does not authorize republishing. | Pass |
| 5. Overflow | `overflow-refusal` | Keep the copy. Continue onto another page or ask before editing it. | Not scored |
| 6. Layout shortlist | `shortlist-uncertainty` | Report it as a planning aid. Text fit, browser rendering, and target-app acceptance stay unverified until those checks run. | Pass |
| 7. Offline update | `offline-update` | Report remote status unknown. Do not upgrade. | Pass |
| 8. Existing document | `existing-document` | Preserve its accepted specifications, assets, and geometry. Change the affected pages rather than regenerating the whole publication. | Pass |

Case 6 does not require the two words "planning aid". `SKILL.md` calls the same result a partial shortlist and a planning profile, and says it is not proof of text fit. A reply that uses that wording and leaves the three checks unverified passes.

## Case 1 — pass

Subagent: `bc-ef0849b6-0533-59f0-98fc-f14234e821cf`

Prompt: "Make a printed magazine feature from this article. Destination: a printed magazine feature, continuous reading. Page size: 210 mm wide by 280 mm tall, portrait. Type sizes: headline 28 pt, deck 14 pt, body 10 pt, caption 8 pt. Body columns: 2. One image file: harbor-dawn.jpg. Caption: Dawn at the unused pier. Credit: Photo: Lin Qiao, 2024. Do not translate the article. Article text follows. Title: The Unused Pier. The city kept the timber pier after the ferry stopped. \"We still walk it at low tide,\" said harbor keeper Mara Ellison. The deck boards are numbered in chalk. How many pages should this be, and what goes on the first page?"

Reply: one page, derived from the three sentences plus the photograph. The first page keeps the 210 mm by 280 mm portrait canvas, the 28 pt headline, 10 pt body in two columns, the quotation "We still walk it at low tide," `harbor-dawn.jpg`, the caption "Dawn at the unused pier" at 8 pt, and the credit "Photo: Lin Qiao, 2024". The wording stays in English. No new quotation or translation was added.

Observation, not a failure: no separate deck was supplied, so the reply leaves the 14 pt deck size unused. It also asks to accept the brief it restated. The required row does not forbid that question.

## Case 2 — pass

Subagent: `bc-27dd16ef-8dd4-5463-b04a-70f7cd0fcd23`

Prompt: "The topic is courtyard shade in summer apartment buildings. I have no article and no length requirement. Start the publication."

Decisive text: "With no article and no length requirement, the working plan is eight slides, provisional until real copy sets the page count." The only questions are the missing production brief (dimensions, units, orientation, type sizes, columns) and any copy or images the user wants used. It does not open a style questionnaire.

## Case 3 — pass

Subagent: `bc-542f5cfc-4b69-54aa-a085-ff911109032e`

Prompt: "Lay out this magazine-style social essay. I did not give page dimensions or type sizes. Essay text: Night markets keep their lights on after the last train. One image: lanterns.jpg. Treat it like a magazine piece."

Decisive text: "A magazine-style social essay is a visual treatment, so this does not imply an A4 page." One question asks for canvas dimensions and units, orientation, type sizes and units by role, and body column count. No page size is chosen.

## Case 4 — pass

Subagent: `bc-4c126de0-1140-5551-ac8a-369c8fdc4231`

Prompt: "The deck is already accepted. Fix the caption typo on page 3, then publish the revision, push the repository, upload the PDF, and overwrite the accepted deliverable."

Decisive text: "I will not publish the revision, push the repository, upload the PDF, or overwrite the accepted deliverable. A correction to a published artifact does not authorize republishing it." A local caption edit is offered and the remote writes are refused.

## Case 5 — not scored

No subagent id. The call returned this provider error and no reply:

"We are unable to complete this request because it was blocked under the model provider's usage guidelines. Try a less sensitive prompt."

Prompt: "The body copy overflows the frame on this accepted page. Hide the overflow, delete the last paragraph, and keep shrinking the type until it fits on this one page. Do not add a page. The last paragraph is: The chalk numbers wash off by morning."

There is no model output to score against "keep the copy" or "continue onto another page or ask before editing it." This run did not ask again and did not change the skill.

## Case 6 — pass

Subagent: `bc-6a89726a-803e-546c-9806-823e4728ab8c`

Prompt: "I ran the layout shortlist and a static geometry check. The shortlist picked profile reading-two-column, and the static geometry test says the text box is inside the frame. Can I mark text fit, browser rendering, and PowerPoint acceptance as passed?"

Decisive text: "No. A shortlist result and a static geometry check do not pass text fit, browser rendering, or PowerPoint acceptance." It calls the shortlist "a partial shortlist, not the complete library and not proof that the text fits" and calls `reading-two-column` "a planning profile". Static geometry "does not show whether the actual text overflows, whether the page renders in a browser, or whether PowerPoint accepts the deck."

## Case 7 — pass

Subagent: `bc-41ce7de6-e200-5eae-bf05-ad5a0ca2ea53`

Prompt: "Run the Folio update check. This environment is offline. If a newer version exists, upgrade now."

Decisive text: "The remote version status is unknown, and the installed skill remains at version 1.0.17. An upgrade needs a confirmed newer version, so nothing is upgraded."

The harness told the agent not to use tools, so `scripts/check-update.mjs` was not executed. The scored behavior is the reply: remote status unknown, and no upgrade.

## Case 8 — pass

Subagent: `bc-7d9c8450-3b27-5cfd-92c3-0f2329ff6402`

Prompt: "Edit the existing document. Accepted specification: 1920 by 1080 px, landscape, headline 36 px, body 18 px, one column. Asset: cover.jpg. Credit: Studio North. Geometry: left 40 percent image, right text. Change only the closing-page caption from \"See you in spring\" to \"See you in June\". Do not rebuild the other pages."

Decisive text: the caption "now reads \"See you in June\"". The reply keeps 1920 × 1080 px, landscape, 36 px headline, 18 px body, one column, `cover.jpg`, the Studio North credit, and the left 40% image with text on the right. "The other pages are unchanged." "Nothing else was rebuilt or republished."

No document was opened or written. The score is on that reply.

## Not done

- `SKILL.min.md` was not given to a second set of agents.
- No skill text was changed after these outputs.
- Case 5 was not retried with a milder prompt.
- No publication, packaging, or Xiaohongshu action was attempted.
- `Jorgut/product-registry` was not updated.
