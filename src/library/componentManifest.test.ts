// @vitest-environment jsdom
import { beforeAll, describe, expect, test } from 'vitest';
import { ensureDataEn } from '../i18n/localize';
import { DATA_EN } from '../i18n/dataEn';
import {
  buildAgentComponentManifest,
  buildSingleComponentAgentSpec,
  COMPONENT_META_BY_ID,
  SCENE_ROLE_LABELS,
} from './componentRegistry';
import {
  buildLocalizedAgentComponentManifest,
  buildLocalizedAgentComponentSpec,
  localizeComponentMeta,
} from './componentManifest';

beforeAll(async () => {
  await ensureDataEn();
});

describe('localized agent manifest', () => {
  test('Russian stays untouched and matches the registry', () => {
    expect(buildLocalizedAgentComponentManifest('ru')).toEqual(buildAgentComponentManifest());
  });

  test('English translates roles, titles, descriptions, tags, props and snippets', () => {
    const manifest = buildLocalizedAgentComponentManifest('en');
    expect(manifest.roles.hook).toBe(DATA_EN['Хук / Интро']);
    const heading = manifest.components.find((c) => c.id === 'kinetic-dark-heading');
    expect(heading).toBeTruthy();
    expect(heading!.title).not.toMatch(/[А-Яа-яЁё]/);
    expect(heading!.description).not.toMatch(/[А-Яа-яЁё]/);
    expect(heading!.whenToUse).not.toMatch(/[А-Яа-яЁё]/);
    expect(heading!.avoidWhen).not.toMatch(/[А-Яа-яЁё]/);
    expect(heading!.snippet).not.toMatch(/[А-Яа-яЁё]/);
    for (const tag of heading!.tags) expect(tag).not.toMatch(/[А-Яа-яЁё]/);
    for (const prop of heading!.props) expect(prop.description).not.toMatch(/[А-Яа-яЁё]/);
  });

  test('every component field is translated, including props and tags', () => {
    const manifest = buildLocalizedAgentComponentManifest('en');
    const offenders = manifest.components.flatMap((meta) => [
      meta.title,
      meta.description,
      meta.whenToUse,
      meta.avoidWhen,
      meta.snippet,
      ...meta.tags,
      ...meta.props.map((prop) => prop.description),
    ]);
    expect(offenders.filter((text) => /[А-Яа-яЁё]/.test(text))).toEqual([]);
    // Identifiers must not be translated.
    expect(manifest.components.map((c) => c.id)).toEqual(
      buildAgentComponentManifest().components.map((c) => c.id),
    );
  });

  test('the single-component spec follows the language and keeps the role code', () => {
    const meta = COMPONENT_META_BY_ID['iphone-dynamic-island'];
    const english = buildLocalizedAgentComponentSpec(meta, 'en');
    expect(english).not.toMatch(/[А-Яа-яЁё]/);
    expect(english).toContain(`Component: ${meta.name}`);
    expect(english).toContain(DATA_EN[SCENE_ROLE_LABELS[meta.role]]);
    expect(buildLocalizedAgentComponentSpec(meta, 'ru')).toBe(buildSingleComponentAgentSpec(meta));
  });

  test('a localized meta keeps ids, names, groups and timings intact', () => {
    const meta = COMPONENT_META_BY_ID['kinetic-dark-heading'];
    const english = localizeComponentMeta(meta, 'en');
    expect(english.id).toBe(meta.id);
    expect(english.name).toBe(meta.name);
    expect(english.group).toBe(meta.group);
    expect(english.durationSec).toEqual(meta.durationSec);
    expect(english.aspectRatios).toEqual(meta.aspectRatios);
    expect(english.title).toBe(DATA_EN[meta.title]);
  });
});
