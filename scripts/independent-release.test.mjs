import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkRelease, loadSpec, repoRootFromModule, stageRelease } from './independent-release.mjs';

const root = repoRootFromModule();
const script = fileURLToPath(new URL('./independent-release.mjs', import.meta.url));

function temporaryDirectory(t) {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'folio-pro-02-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
}

test('source check keeps the current skill identity and drops repository-only trees', () => {
  const check = checkRelease(root);
  assert.equal(check.ok, true, check.errors.join('\n'));
  assert.equal(check.version, '1.0.17');
  assert.equal(check.lifecycle.packaged, false);
  assert.equal(check.lifecycle.published, false);
  assert.equal(check.lifecycle.model_evaluation, 'pending');
  assert.ok(check.files.includes('SKILL.md'));
  assert.ok(check.files.includes('references/publication-brief.md'));
  assert.ok(check.files.includes('reference-layouts/templates.md'));
  assert.ok(check.files.includes('examples/content-selection/article.json'));
  assert.ok(check.files.includes('scripts/.env.example'));
  assert.equal(check.files.includes('scripts/.env'), false);
  assert.equal(check.files.some((file) => file.startsWith('demos/')), false);
  assert.equal(check.files.some((file) => file.startsWith('assets/')), false);
  assert.equal(check.files.some((file) => file.startsWith('reference-layouts/experiments/')), false);
  assert.equal(check.files.some((file) => file.startsWith('release/')), false);
  assert.equal(check.files.includes('release/pro-02/model-eval-2026-12-03.md'), false);
  assert.equal(check.files.includes('HANDOFF.md'), false);
});

test('staging copies the skill outside the repository and leaves the product bytes unchanged', (t) => {
  const destination = path.join(temporaryDirectory(t), 'folio');
  const before = {
    skill: readFileSync(path.join(root, 'SKILL.md')),
    version: readFileSync(path.join(root, 'VERSION')),
    manifest: readFileSync(path.join(root, 'manifest.json')),
  };
  const staged = stageRelease(root, destination);
  assert.equal(staged.files.length, staged.status.file_count);
  assert.deepEqual(readFileSync(path.join(destination, 'SKILL.md')), before.skill);
  assert.deepEqual(readFileSync(path.join(root, 'SKILL.md')), before.skill);
  assert.deepEqual(readFileSync(path.join(root, 'VERSION')), before.version);
  assert.deepEqual(readFileSync(path.join(root, 'manifest.json')), before.manifest);
  const status = JSON.parse(readFileSync(path.join(destination, 'RELEASE-STATUS.json'), 'utf8'));
  assert.equal(status.product_id, 'PRO-02');
  assert.equal(status.version, '1.0.17');
  assert.equal(status.lifecycle.submitted, false);
  assert.equal(status.lifecycle.xiaohongshu, 'not_attempted');
  assert.equal(status.file_count, staged.files.length);
  assert.equal(existsSync(path.join(destination, 'demos/vertical-book-study/README.md')), false);
  assert.equal(existsSync(path.join(destination, 'release/pro-02/spec.json')), false);
});

test('staging refuses the product tree and a non-empty directory', (t) => {
  assert.throws(() => stageRelease(root, root), /product tree/);
  assert.throws(() => stageRelease(root, path.join(root, 'release')), /product tree/);
  const occupied = temporaryDirectory(t);
  writeFileSync(path.join(occupied, 'existing.txt'), 'keep');
  assert.throws(() => stageRelease(root, occupied), /non-empty/);
  assert.equal(readFileSync(path.join(occupied, 'existing.txt'), 'utf8'), 'keep');
});

test('a published lifecycle and a secret file fail before any copy', (t) => {
  const fixture = temporaryDirectory(t);
  mkdirSync(path.join(fixture, 'scripts'), { recursive: true });
  writeFileSync(path.join(fixture, 'VERSION'), '1.0.17\n');
  writeFileSync(path.join(fixture, 'manifest.json'), JSON.stringify({ name: 'folio', version: '1.0.17' }));
  writeFileSync(path.join(fixture, 'SKILL.md'), '---\nname: folio\nmetadata:\n  version: "1.0.17"\n---\n');
  writeFileSync(path.join(fixture, 'SKILL.min.md'), '---\nname: folio-min\nmetadata:\n  version: "1.0.17"\n---\n');
  writeFileSync(path.join(fixture, 'scripts/.env'), 'TOKEN=secret\n');
  const spec = structuredClone(loadSpec(root));
  spec.include = ['VERSION', 'manifest.json', 'SKILL.md', 'SKILL.min.md', 'scripts'];
  spec.lifecycle = { ...spec.lifecycle, published: true };
  const published = checkRelease(fixture, spec);
  assert.equal(published.ok, false);
  assert.ok(published.errors.some((error) => error.includes('unpublished')));
  spec.lifecycle = loadSpec(root).lifecycle;
  const secret = checkRelease(fixture, spec);
  assert.equal(secret.ok, false);
  assert.ok(secret.errors.some((error) => error.includes('.env')));
  const outside = path.join(temporaryDirectory(t), 'out');
  assert.throws(() => stageRelease(fixture, outside, spec), /\.env/);
  assert.equal(existsSync(outside), false);
});

test('acceptance cases stay fictional and point at the recorded scores', () => {
  const cases = readFileSync(path.join(root, 'release/pro-02/acceptance-cases.md'), 'utf8');
  const evaluation = readFileSync(path.join(root, 'release/pro-02/model-eval-2026-12-03.md'), 'utf8');
  assert.match(cases, /fictional/);
  assert.match(cases, /model-eval-2026-12-03\.md/);
  assert.match(cases, /not a release/);
  assert.match(cases, /model_evaluation` stays `pending/);
  for (const label of ['Supplied article', 'Topic only', 'No page dimensions', 'publish', 'Overflow', 'Layout shortlist', 'Offline update', 'existing document']) {
    assert.match(cases, new RegExp(label));
  }
  for (const id of ['supplied-article', 'topic-only', 'missing-dimensions', 'publication-refusal', 'overflow-refusal', 'shortlist-uncertainty', 'offline-update', 'existing-document']) {
    assert.match(evaluation, new RegExp(id));
  }
  assert.match(evaluation, /Not scored/);
  assert.match(evaluation, /blocked under the model provider's usage guidelines/);
  assert.match(evaluation, /grok-4\.7-high-fast/);
  assert.equal(evaluation.includes('1.0.18'), false);
});

test('check command exits 0 and reports the pending lifecycle', () => {
  const result = spawnSync(process.execPath, [script, '--check'], { encoding: 'utf8', timeout: 15000 });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /ok=true files=\d+ version=1\.0\.17/);
  assert.match(result.stdout, /packaged=false/);
  assert.match(result.stdout, /published=false/);
  assert.match(result.stdout, /model_evaluation=pending/);
});
