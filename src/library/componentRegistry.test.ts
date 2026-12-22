import { test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  buildAgentComponentManifest,
  buildSingleComponentAgentSpec,
  COMPONENT_META_BY_ID,
  COMPONENT_REGISTRY,
  filterComponentMetadata,
  getTopComponentTags,
} from './componentRegistry';
import { STANDARD_COMPONENTS } from '../components/studio/StandardComponentsKit';

test('registry covers 100% of STANDARD_COMPONENTS with exact 1-to-1 parity', () => {
  assert.equal(STANDARD_COMPONENTS.length, 49);
  assert.equal(COMPONENT_REGISTRY.length, STANDARD_COMPONENTS.length);

  const specIds = new Set(STANDARD_COMPONENTS.map((c) => c.id));
  const regIds = new Set(COMPONENT_REGISTRY.map((m) => m.id));

  assert.equal(specIds.size, STANDARD_COMPONENTS.length, 'Duplicate IDs in STANDARD_COMPONENTS');
  assert.equal(regIds.size, COMPONENT_REGISTRY.length, 'Duplicate IDs in COMPONENT_REGISTRY');

  for (const spec of STANDARD_COMPONENTS) {
    const meta = COMPONENT_META_BY_ID[spec.id];
    assert.ok(meta, `Missing registry metadata for component "${spec.id}"`);
    assert.equal(meta.name, spec.name, `Symbol name mismatch for "${spec.id}"`);
    assert.equal(meta.group, spec.group, `Group mismatch for "${spec.id}"`);
  }
});

test('every component metadata entry has rich tags, guidance, valid pairs, props, and existing sourceFile', () => {
  for (const meta of COMPONENT_REGISTRY) {
    assert.ok(meta.tags.length >= 5, `"${meta.id}" should have at least 5 tags`);
    assert.equal(new Set(meta.tags).size, meta.tags.length, `"${meta.id}" contains duplicate tags`);
    assert.ok(meta.description.trim().length > 10, `"${meta.id}" missing description`);
    assert.ok(meta.whenToUse.trim().length > 15, `"${meta.id}" missing whenToUse`);
    assert.ok(meta.avoidWhen.trim().length > 15, `"${meta.id}" missing avoidWhen`);
    assert.ok(meta.aspectRatios.length >= 1, `"${meta.id}" missing aspectRatios`);
    assert.ok(
      meta.durationSec[0] > 0 && meta.durationSec[1] >= meta.durationSec[0],
      `"${meta.id}" invalid durationSec`,
    );
    assert.ok(meta.props.length >= 1, `"${meta.id}" missing props`);
    assert.ok(existsSync(meta.sourceFile), `"${meta.id}" sourceFile not found: ${meta.sourceFile}`);
    assert.ok(
      meta.pairsWith.length >= 2,
      `"${meta.id}" should list at least 2 companion components`,
    );

    for (const pairId of meta.pairsWith) {
      assert.notEqual(pairId, meta.id, `"${meta.id}" must not pair with itself`);
      assert.ok(
        COMPONENT_META_BY_ID[pairId],
        `"${meta.id}" pairsWith unknown component "${pairId}"`,
      );
    }
  }
});

test('filterComponentMetadata filters accurately by Russian/English query, tag, role, and group', () => {
  const hooks = filterComponentMetadata(STANDARD_COMPONENTS, { role: 'hook' });
  assert.ok(hooks.length >= 4);
  assert.ok(hooks.some((c) => c.id === 'kinetic-dark-heading'));

  const comparisons = filterComponentMetadata(STANDARD_COMPONENTS, { query: 'сравнение' });
  assert.ok(comparisons.length >= 5);
  assert.ok(comparisons.some((c) => c.id === 'vs-battle-split'));
  assert.ok(comparisons.some((c) => c.id === 'leader-versus-duel'));

  const linuxByTag = filterComponentMetadata(STANDARD_COMPONENTS, { tag: 'linux' });
  assert.equal(linuxByTag.length, 1);
  assert.equal(linuxByTag[0].id, 'linux-neofetch-terminal');

  const deviceHooks = filterComponentMetadata(STANDARD_COMPONENTS, {
    group: 'devices',
    query: 'macos',
  });
  assert.ok(deviceHooks.some((c) => c.id === 'macos-dock-stage'));
});

test('static agent-component-manifest.json is present and strictly synced with registry', () => {
  const manifestPath = 'public/assets/agent-component-manifest.json';
  assert.ok(existsSync(manifestPath), 'Static agent-component-manifest.json must exist');

  const parsed = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const live = buildAgentComponentManifest();

  assert.equal(parsed.schema, 'motion-kit/agent-manifest-v1');
  assert.equal(parsed.totalComponents, 49);
  assert.deepEqual(parsed, live);
});

test('getTopComponentTags and buildSingleComponentAgentSpec return structured output', () => {
  const topTags = getTopComponentTags(10);
  assert.equal(topTags.length, 10);
  assert.ok(topTags[0].count >= topTags[9].count);

  const sample = COMPONENT_META_BY_ID['iphone-dynamic-island'];
  const specText = buildSingleComponentAgentSpec(sample);
  assert.match(specText, /Component: IPhoneDynamicIsland/);
  assert.match(specText, /Tags: .*#iphone/);
  assert.match(specText, /When to use:/);
  assert.match(specText, /Avoid when:/);
  assert.match(specText, /Props:/);
  assert.match(specText, /JSX:/);
});
