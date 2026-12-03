#!/usr/bin/env node

import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SPEC_RELATIVE = 'release/pro-02/spec.json';
const REQUIRED_LIFECYCLE = {
  source_adaptation: 'draft',
  packaged: false,
  submitted: false,
  published: false,
  merged: false,
  official_packaging: 'unverified',
  xiaohongshu: 'not_attempted',
  model_evaluation: 'pending',
};

export function repoRootFromModule() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
}

export function loadSpec(root) {
  const specPath = path.join(root, SPEC_RELATIVE);
  return JSON.parse(readFileSync(specPath, 'utf8'));
}

function posix(relativePath) {
  return relativePath.split(path.sep).join('/');
}

function isExcluded(relativePath, spec) {
  return spec.exclude.some((prefix) => relativePath === prefix || relativePath.startsWith(`${prefix}/`));
}

function isDeniedFile(relativePath, spec) {
  const base = path.posix.basename(relativePath);
  if (spec.deny_file_names.includes(base)) return true;
  if (base === '.env' || (base.startsWith('.env.') && base !== '.env.example')) return true;
  return spec.deny_suffixes.some((suffix) => base.endsWith(suffix));
}

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { name: null, version: null };
  const name = match[1].match(/^name:\s*(\S+)/m);
  const version = match[1].match(/version:\s*"([^"]+)"/);
  return { name: name?.[1] ?? null, version: version?.[1] ?? null };
}

function walkIncluded(root, spec, errors) {
  const files = [];
  for (const entry of spec.include) {
    const absolute = path.join(root, entry);
    if (!existsSync(absolute)) {
      errors.push(`missing include path: ${entry}`);
      continue;
    }
    const stat = lstatSync(absolute);
    if (stat.isSymbolicLink()) {
      errors.push(`refusing symlink: ${entry}`);
      continue;
    }
    if (stat.isFile()) {
      consider(entry, files, spec, errors);
      continue;
    }
    if (!stat.isDirectory()) {
      errors.push(`unsupported include path: ${entry}`);
      continue;
    }
    walkDirectory(root, entry, files, spec, errors);
  }
  return files.sort();
}

function walkDirectory(root, directory, files, spec, errors) {
  const absolute = path.join(root, directory);
  for (const name of readdirSync(absolute)) {
    const relative = posix(path.join(directory, name));
    const child = path.join(root, relative);
    const stat = lstatSync(child);
    if (stat.isSymbolicLink()) {
      errors.push(`refusing symlink: ${relative}`);
      continue;
    }
    if (stat.isDirectory()) {
      if (isExcluded(relative, spec)) continue;
      walkDirectory(root, relative, files, spec, errors);
      continue;
    }
    if (stat.isFile()) consider(relative, files, spec, errors);
  }
}

function consider(relativePath, files, spec, errors) {
  if (isExcluded(relativePath, spec)) return;
  if (isDeniedFile(relativePath, spec)) {
    errors.push(`refusing denied file: ${relativePath}`);
    return;
  }
  files.push(relativePath);
}

function sameJson(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

export function checkRelease(root, spec = loadSpec(root)) {
  const errors = [];
  if (!sameJson(spec.lifecycle, REQUIRED_LIFECYCLE)) {
    errors.push('lifecycle must stay an unpublished source draft');
  }
  const version = existsSync(path.join(root, spec.identity.version_file))
    ? readFileSync(path.join(root, spec.identity.version_file), 'utf8').trim()
    : '';
  if (!version) errors.push('VERSION is missing');
  const manifestPath = path.join(root, spec.identity.manifest);
  const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
  if (manifest.name !== spec.identity.manifest_name) errors.push(`manifest name is ${manifest.name ?? 'missing'}`);
  if (manifest.version !== version) errors.push('manifest version differs from VERSION');
  for (const skill of [spec.identity.skill, spec.identity.skill_min]) {
    const skillPath = path.join(root, skill.path);
    const parsed = existsSync(skillPath) ? frontmatter(readFileSync(skillPath, 'utf8')) : { name: null, version: null };
    if (parsed.name !== skill.name) errors.push(`${skill.path} name is ${parsed.name ?? 'missing'}`);
    if (parsed.version !== version) errors.push(`${skill.path} version differs from VERSION`);
  }
  const files = walkIncluded(root, spec, errors);
  const skillCopies = files.filter((file) => file.endsWith('/SKILL.md') || file === 'SKILL.md');
  if (skillCopies.length !== 1 || skillCopies[0] !== 'SKILL.md') {
    errors.push('snapshot must keep a single root SKILL.md');
  }
  return { ok: errors.length === 0, errors, files, version, lifecycle: spec.lifecycle };
}

function assertOutsideProduct(root, destination) {
  const resolvedRoot = path.resolve(root);
  const resolvedDestination = path.resolve(destination);
  const relative = path.relative(resolvedRoot, resolvedDestination);
  if (relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))) {
    throw new Error(`refusing to stage inside the product tree: ${resolvedDestination}`);
  }
}

function gitHead(root) {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
      timeout: 5000,
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch {
    return null;
  }
}

export function stageRelease(root, destination, spec = loadSpec(root)) {
  const check = checkRelease(root, spec);
  if (!check.ok) {
    const error = new Error(check.errors.join('\n'));
    error.errors = check.errors;
    throw error;
  }
  assertOutsideProduct(root, destination);
  if (existsSync(destination) && readdirSync(destination).length > 0) {
    throw new Error(`refusing to write into a non-empty directory: ${destination}`);
  }
  const before = readFileSync(path.join(root, 'SKILL.md'));
  mkdirSync(destination, { recursive: true });
  for (const relative of check.files) {
    const target = path.join(destination, relative);
    mkdirSync(path.dirname(target), { recursive: true });
    copyFileSync(path.join(root, relative), target);
  }
  const status = {
    product_id: spec.product_id,
    name: spec.name,
    version: check.version,
    source_head: gitHead(root),
    file_count: check.files.length,
    lifecycle: check.lifecycle,
  };
  writeFileSync(path.join(destination, 'RELEASE-STATUS.json'), `${JSON.stringify(status, null, 2)}\n`);
  if (!readFileSync(path.join(root, 'SKILL.md')).equals(before)) {
    throw new Error('staging changed the product SKILL.md');
  }
  return { ...check, destination, status };
}

function printCheck(check) {
  const lifecycle = check.lifecycle;
  console.log(`ok=${check.ok} files=${check.files.length} version=${check.version} packaged=${lifecycle.packaged} submitted=${lifecycle.submitted} published=${lifecycle.published} official_packaging=${lifecycle.official_packaging} model_evaluation=${lifecycle.model_evaluation}`);
}

function main() {
  const root = repoRootFromModule();
  const stageFlag = process.argv.indexOf('--stage');
  if (stageFlag !== -1) {
    const destination = process.argv[stageFlag + 1];
    if (!destination || destination.startsWith('--')) {
      console.error('Usage: node scripts/independent-release.mjs --stage /absolute/path/outside-this-repo');
      process.exit(1);
    }
    try {
      const staged = stageRelease(root, destination);
      printCheck(staged);
      console.log(`staged=${staged.destination}`);
    } catch (error) {
      console.error(error.message);
      process.exit(1);
    }
    return;
  }
  const check = checkRelease(root);
  printCheck(check);
  if (!check.ok) {
    for (const error of check.errors) console.error(error);
    process.exit(1);
  }
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) main();
