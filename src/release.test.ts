import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'vitest';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const changelog = readFileSync('CHANGELOG.md', 'utf8');

test('package, lockfile and changelog agree on the release version', () => {
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/, 'package.json version must be SemVer');
  assert.equal(lock.version, pkg.version, 'package-lock.json top-level version is stale');
  assert.equal(lock.packages[''].version, pkg.version, 'package-lock.json root package is stale');
  assert.ok(
    changelog.includes(`## [${pkg.version}]`),
    `CHANGELOG.md has no section for ${pkg.version}`,
  );
});

test('the newest changelog entry is the shipped version, not Unreleased', () => {
  const sections = [...changelog.matchAll(/^## \[([^\]]+)\]/gm)].map((match) => match[1]);
  assert.ok(sections.length > 1, 'changelog should contain a history');
  assert.equal(sections[0], pkg.version, 'newest changelog section must match package.json');
  assert.ok(
    !sections.includes('Unreleased'),
    'Unreleased must be folded into a version before release',
  );
});

test('engines.node accepts the Node version used in .nvmrc', () => {
  const nvmrc = readFileSync('.nvmrc', 'utf8').trim();
  const major = Number(nvmrc.split('.')[0]);
  assert.ok(Number.isInteger(major) && major > 0, `.nvmrc does not name a version: ${nvmrc}`);

  const range = String(pkg.engines?.node ?? '');
  // We only pin an open-ended minimum; make sure it is not above the tested major.
  const minimum = Number(range.match(/\d+/)?.[0]);
  assert.ok(Number.isFinite(minimum), `engines.node is not a usable range: ${range}`);
  assert.ok(major >= minimum, `.nvmrc Node ${major} is below engines.node ${minimum}`);
});
