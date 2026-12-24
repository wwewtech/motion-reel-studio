import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'vitest';
import {
  buildIconJsxSnippet,
  buildIconSvgMarkup,
  filterIconCatalog,
  ICON_CATALOG,
  ICONS_WITH_HISTORY_COUNT,
} from './iconCatalog';
import {
  getStageLabelRu,
  LOGO_HISTORY_BY_ICON_ID,
  LOGO_HISTORY_TIMELINES,
  resolveIconLogoHistory,
  TOTAL_LOGO_HISTORY_ERAS,
} from './logoHistoryData';

const PUBLIC_ROOT = path.resolve(process.cwd(), 'public');

test(
  'every brand timeline has >= 2 verified eras, valid stage endpoints, and transparent HTTPS source URLs',
  { timeout: 30_000 },
  () => {
    assert.ok(
      LOGO_HISTORY_TIMELINES.length >= 190,
      `Expected >= 190 brands, got ${LOGO_HISTORY_TIMELINES.length}`,
    );
    assert.ok(
      TOTAL_LOGO_HISTORY_ERAS >= 600,
      `Expected >= 600 eras, got ${TOTAL_LOGO_HISTORY_ERAS}`,
    );

    const seenBrands = new Set<string>();
    for (const timeline of LOGO_HISTORY_TIMELINES) {
      assert.ok(!seenBrands.has(timeline.brandKey), `Duplicate brandKey: ${timeline.brandKey}`);
      seenBrands.add(timeline.brandKey);
      assert.ok(timeline.eras.length >= 2, `${timeline.brandKey} must have >= 2 eras`);
      assert.equal(
        timeline.eras[0].stage,
        'first',
        `${timeline.brandKey} should start with first era`,
      );
      assert.equal(
        timeline.eras[timeline.eras.length - 1].stage,
        'new',
        `${timeline.brandKey} should end with new era`,
      );

      const seenKeys = new Set<string>();
      for (const era of timeline.eras) {
        assert.ok(!seenKeys.has(era.key), `Duplicate era key ${era.key} in ${timeline.brandKey}`);
        seenKeys.add(era.key);
        assert.ok(
          era.sourceUrl.startsWith('https://'),
          `Invalid sourceUrl in ${timeline.brandKey}: ${era.sourceUrl}`,
        );
        assert.ok(era.url.startsWith('/assets/'), `Asset URL must be local: ${era.url}`);

        const diskPath = path.join(PUBLIC_ROOT, era.url.replace(/^\//, ''));
        assert.ok(fs.existsSync(diskPath), `Missing local asset on disk: ${diskPath}`);
        const buf = fs.readFileSync(diskPath);
        assert.ok(buf.length > 100, `Asset unexpectedly tiny: ${diskPath}`);
        if (era.format === 'svg') {
          assert.ok(buf.toString('utf8').includes('<svg'), `Invalid SVG payload: ${diskPath}`);
        } else {
          assert.equal(buf[0], 0x89, `Invalid PNG magic byte 0: ${diskPath}`);
          assert.equal(buf[1], 0x50, `Invalid PNG magic byte 1: ${diskPath}`);
          assert.equal(buf[2], 0x4e, `Invalid PNG magic byte 2: ${diskPath}`);
          assert.equal(buf[3], 0x47, `Invalid PNG magic byte 3: ${diskPath}`);
        }
      }
    }
  },
);

test('every mapped iconId exists in ICON_CATALOG and enriches officialVariants + searchable tags', () => {
  const byId = new Map(ICON_CATALOG.map((item) => [item.id, item]));
  for (const timeline of LOGO_HISTORY_TIMELINES) {
    assert.ok(timeline.iconIds.length >= 1, `${timeline.brandKey} has no iconIds`);
    for (const iconId of timeline.iconIds) {
      const item = byId.get(iconId);
      assert.ok(
        item,
        `Timeline ${timeline.brandKey} references missing ICON_CATALOG id: ${iconId}`,
      );
      assert.equal(item.logoHistory?.brandKey, timeline.brandKey);
      assert.ok(LOGO_HISTORY_BY_ICON_ID.has(iconId));
      const historyVariants = (item.officialVariants ?? []).filter((v) =>
        v.key.startsWith('history:'),
      );
      assert.equal(historyVariants.length, timeline.eras.length);
    }
  }
});

test('resolveIconLogoHistory provides honest status for multi-era brands, single-era brands, and UI/3D glyphs', () => {
  const apple = ICON_CATALOG.find((i) => i.id === 'eco:eco-apple-official');
  assert.ok(apple);
  const appleRes = resolveIconLogoHistory(apple);
  assert.equal(appleRes.status, 'multi-era');
  assert.ok((appleRes.timeline?.eras.length ?? 0) >= 7);

  const singleEraBrand = ICON_CATALOG.find(
    (i) => i.source === 'official-svg' && !LOGO_HISTORY_BY_ICON_ID.has(i.id),
  );
  assert.ok(singleEraBrand);
  const singleRes = resolveIconLogoHistory(singleEraBrand);
  assert.equal(singleRes.status, 'single-era-brand');
  assert.equal(singleRes.timeline, null);
  assert.ok(singleRes.reason.includes('Wikimedia Commons'));

  const lucideIcon = ICON_CATALOG.find((i) => i.source === 'lucide');
  assert.ok(lucideIcon);
  const lucideRes = resolveIconLogoHistory(lucideIcon);
  assert.equal(lucideRes.status, 'non-brand-glyph');
  assert.equal(lucideRes.timeline, null);
});

test('filterIconCatalog supports onlyWithHistory toggle, year search, and historical variant markup export', () => {
  const withHistory = filterIconCatalog(ICON_CATALOG, '', 'all', true);
  assert.equal(withHistory.length, ICONS_WITH_HISTORY_COUNT);
  assert.ok(withHistory.length >= 290);

  const search1976 = filterIconCatalog(ICON_CATALOG, '1976', 'all', true);
  assert.ok(search1976.some((i) => i.id === 'eco:eco-apple-official'));

  const firefox = ICON_CATALOG.find((i) => i.id === 'brand:firefox');
  assert.ok(firefox);
  const firstFirefox = firefox.officialVariants?.find((v) => v.key === 'history:2004');
  assert.ok(firstFirefox);
  const svgSnippet = buildIconSvgMarkup(firefox, 48, true, firstFirefox);
  const jsxSnippet = buildIconJsxSnippet(firefox, 48, firstFirefox);
  assert.ok(svgSnippet.includes('/assets/logo-history/firefox-2004.svg'));
  assert.ok(jsxSnippet.includes('/assets/logo-history/firefox-2004.svg'));
  assert.equal(getStageLabelRu('first'), 'Самый первый');
  assert.equal(getStageLabelRu('old'), 'Старый');
  assert.equal(getStageLabelRu('new'), 'Новый');
});
