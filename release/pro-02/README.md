# PRO-02 Folio independent release adaptation

This directory records a source snapshot of the existing Folio skill. The operating instructions remain `SKILL.md` and `SKILL.min.md` at the repository root. Version `1.0.17` is unchanged.

`spec.json` is the allowlist. It includes the files the current skill reads, including the empty `scripts/.env.example` placeholder, and leaves demos, experiments, screenshots, session notes, and this release record in the development repository. A real `.env` file fails the check.

```bash
node scripts/independent-release.mjs --check
node scripts/independent-release.mjs --stage /absolute/path/outside-this-repo
```

`--check` reads the repository and prints a file count. `--stage` copies that allowlist into an empty directory outside the repository and writes `RELEASE-STATUS.json` there. The command refuses to write inside the product tree.

Both commands leave packaging, submission, publication, and Xiaohongshu review unattempted. `acceptance-cases.md` is a fictional case list. The 2026-12-03 scores are in `model-eval-2026-12-03.md`. The snapshot lifecycle field `model_evaluation` stays `pending` because this directory is an unpublished source draft, not a release.

Official channel packaging is unverified. Do not treat a staged directory as a released product.
