import { test } from 'vitest';
import assert from 'node:assert/strict';
import { LIBRARY_STATS } from './libraryStats';
import { ICON_CATALOG, ICONS_WITH_HISTORY_COUNT, TOTAL_OFFICIAL_SVG_VARIANTS } from './iconCatalog';
import { LOGO_HISTORY_TIMELINES, TOTAL_LOGO_HISTORY_ERAS } from './logoHistoryData';
import { TECH_LEADERS } from './techLeadersData';

test('library header counts match the shipped data', () => {
  assert.equal(LIBRARY_STATS.icons, ICON_CATALOG.length);
  assert.equal(LIBRARY_STATS.iconVariants, TOTAL_OFFICIAL_SVG_VARIANTS);
  assert.equal(LIBRARY_STATS.iconsWithHistory, ICONS_WITH_HISTORY_COUNT);
  assert.equal(LIBRARY_STATS.logoHistories, LOGO_HISTORY_TIMELINES.length);
  assert.equal(LIBRARY_STATS.logoEras, TOTAL_LOGO_HISTORY_ERAS);
  assert.equal(LIBRARY_STATS.leaders, TECH_LEADERS.length);
});
