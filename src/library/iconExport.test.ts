// @vitest-environment jsdom
import { beforeAll, describe, expect, test } from 'vitest';
import { ensureDataEn, localize } from '../i18n/localize';
import { DATA_EN } from '../i18n/dataEn';
import { ICON_CATALOG } from './iconCatalog';
import { buildLocalizedIconJsx, buildLocalizedIconSvg, localizedIconUsage } from './iconExport';

beforeAll(async () => {
  await ensureDataEn();
});

const vkMusic = ICON_CATALOG.find((item) => item.id === 'social:ru-vkmusic')!;
const russianTitle = ICON_CATALOG.find((item) => /[А-Яа-яЁё]/.test(item.title))!;

describe('localized icon exports', () => {
  test('the inspector usage line carries the English title in alt', () => {
    expect(localizedIconUsage(vkMusic, 'ru')).toBe(vkMusic.jsxUsage);
    const english = localizedIconUsage(vkMusic, 'en');
    expect(english).toContain(DATA_EN[vkMusic.title]);
    expect(english).not.toMatch(/[А-Яа-яЁё]/);
  });

  test('clipboard JSX and SVG use the localized title and variant label', () => {
    const russianVariant =
      russianTitle.officialVariants?.find((variant) => /[А-Яа-яЁё]/.test(variant.label)) ?? null;
    const jsx = buildLocalizedIconJsx(russianTitle, 'en', 32, russianVariant);
    expect(jsx).not.toMatch(/[А-Яа-яЁё]/);
    expect(jsx).toContain(localize('en', russianTitle.title));
    if (russianVariant) {
      expect(jsx).toContain(localize('en', russianVariant.label));
    }
    const svg = buildLocalizedIconSvg(russianTitle, 'en', 32, true, russianVariant);
    expect(svg).not.toMatch(/[А-Яа-яЁё]/);
    expect(svg).toContain(localize('en', russianTitle.title));
  });

  test('Russian exports are untouched', () => {
    expect(localizedIconUsage(vkMusic, 'ru')).toBe(vkMusic.jsxUsage);
    expect(buildLocalizedIconJsx(vkMusic, 'ru', 32, null)).toContain(vkMusic.title);
  });

  test('every Cyrillic-looking icon title and variant label translates to letterless English', () => {
    const offenders: string[] = [];
    for (const item of ICON_CATALOG) {
      if (/[А-Яа-яЁё]/.test(localize('en', item.title))) offenders.push(item.title);
      for (const variant of item.officialVariants ?? []) {
        if (/[А-Яа-яЁё]/.test(localize('en', variant.label))) offenders.push(variant.label);
      }
    }
    expect(offenders.slice(0, 10)).toEqual([]);
  });
});
