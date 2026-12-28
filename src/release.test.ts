import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

test('release-notes.mjs extracts the current CHANGELOG section with the site link', () => {
  const dir = mkdtempSync(join(tmpdir(), 'mrs-notes-'));
  const out = join(dir, 'notes.md');
  try {
    const result = spawnSync(process.execPath, ['tools/release-notes.mjs', '--out', out], {
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr);
    const notes = readFileSync(out, 'utf8');
    assert.ok(notes.includes(`# Motion Reel Studio ${pkg.version}`), 'header with version');
    assert.ok(notes.includes(`## [${pkg.version}]`) === false, 'changelog heading is rewritten');
    assert.ok(notes.includes('https://wwewtech.github.io/motion-reel-studio/'), 'site link');
    assert.ok(notes.includes(`compare/v`), 'comparison link');
    // The next version's section must not leak into the notes.
    const older = [...changelog.matchAll(/^## \[([^\]]+)\]/gm)]
      .map((match) => match[1])
      .find((version) => version !== pkg.version);
    if (older) {
      assert.ok(!notes.includes(`## [${older}]`), `older section ${older} leaked into notes`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
