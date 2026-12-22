import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  buildIconJsxSnippet,
  buildIconSvgMarkup,
  filterIconCatalog,
  getStaticAssetUrl,
  ICON_CATALOG,
  ICON_CATEGORIES,
  resolveBrandColor,
  TOTAL_OFFICIAL_SVG_VARIANTS,
} from './iconCatalog';
import { TECH_LEADERS } from './techLeadersData';

test('icon catalog contains at least 1900 verified unique icons and 2700+ official SVG variants from all 5 real sources', () => {
  assert.ok(ICON_CATALOG.length >= 1900, `Expected >= 1900 icons, got ${ICON_CATALOG.length}`);
  assert.ok(
    TOTAL_OFFICIAL_SVG_VARIANTS >= 2700,
    `Expected >= 2700 official SVG variants, got ${TOTAL_OFFICIAL_SVG_VARIANTS}`,
  );
  const ids = new Set(ICON_CATALOG.map((i) => i.id));
  assert.equal(ids.size, ICON_CATALOG.length, 'Icon IDs must be unique');

  const sources = new Set(ICON_CATALOG.map((i) => i.source));
  assert.deepEqual(
    [...sources].sort(),
    ['lobehub', 'lucide', 'official-svg', 'simple-icons', 'studio'],
    'All 5 verified icon sources must be present',
  );

  for (const item of ICON_CATALOG) {
    assert.ok(item.title.length > 0, `Missing title on ${item.id}`);
    if (item.source === 'lobehub' || item.source === 'official-svg') {
      assert.ok(
        item.assetFile && item.assetFile.endsWith('.svg'),
        `Missing SVG file on ${item.id}`,
      );
      assert.ok(item.assetDir, `Missing assetDir on ${item.id}`);
    } else if (item.source === 'simple-icons') {
      assert.ok(item.brandPath && item.brandPath.length > 10, `Missing SVG path on ${item.id}`);
    } else if (item.source === 'lucide') {
      assert.ok(
        item.lucideNodes && item.lucideNodes.length > 0,
        `Missing Lucide SVG nodes on ${item.id}`,
      );
    } else {
      assert.ok(item.studioKey, `Missing studioKey on ${item.id}`);
    }
  }

  const nonAllSum = ICON_CATEGORIES.filter((c) => c.id !== 'all').reduce(
    (acc, c) => acc + c.count,
    0,
  );
  assert.equal(nonAllSum, ICON_CATALOG.length, 'Category counts must sum to total catalog length');
});

test('filterIconCatalog finds OpenAI, Google, Apple/iOS/macOS, Linux, 2026 AI harnesses, and global/US/EU/CN/RU socials', () => {
  const agents = filterIconCatalog(ICON_CATALOG, '', 'agents');
  assert.ok(agents.length >= 160, `Expected >= 160 AI Agents & CLI icons, got ${agents.length}`);

  const ecosystems = filterIconCatalog(ICON_CATALOG, '', 'ecosystems');
  assert.ok(
    ecosystems.length >= 150,
    `Expected >= 150 Google/Apple/Linux ecosystem icons, got ${ecosystems.length}`,
  );

  const social = filterIconCatalog(ICON_CATALOG, '', 'social');
  assert.ok(
    social.length >= 200,
    `Expected >= 200 global/US/EU/CN social & messenger icons, got ${social.length}`,
  );

  const ru = filterIconCatalog(ICON_CATALOG, '', 'ru');
  assert.ok(ru.length >= 85, `Expected >= 85 Russian social & brand icons, got ${ru.length}`);

  for (const needle of [
    'chatgpt',
    'openai',
    'gmail',
    'google drive',
    'google docs',
    'google sheets',
    'google calendar',
    'google maps',
    'google photos',
    'google translate',
    'google wallet',
    'google antigravity',
    'app store',
    'icloud',
    'safari',
    'siri',
    'facetime',
    'apple notes',
    'apple wallet',
    'apple pay',
    'xcode',
    'linux mint',
    'ubuntu',
    'arch linux',
    'opensuse',
    'red hat',
    'proxmox',
    'hyprland',
    'kde plasma',
    'gnome',
    'kuaishou',
    'zhihu',
    'douban',
    'lark',
    'taobao',
    'netease',
    'proton mail',
    'proton vpn',
    'tuta',
    'deepl',
    'vivaldi',
    'revolut',
    'threads',
    'kick',
    'rumble',
    'farcaster',
    'minimax code',
    'deepseek harness',
    'orca dev',
    'habr',
    'vk',
    'rutube',
    'telegram',
  ]) {
    const hits = filterIconCatalog(ICON_CATALOG, needle, 'all');
    assert.ok(hits.length >= 1, `Expected to find "${needle}" in catalog`);
  }

  // Verify multi-variant official SVGs on key 2026 harnesses & AI brands
  const dsh = ICON_CATALOG.find((i) => i.id === 'modern:deepseek-harness');
  assert.ok(
    dsh && (dsh.officialVariants?.length ?? 0) >= 5,
    'DeepSeek Harness must expose 5 official SVG variants',
  );
  const openai = ICON_CATALOG.find((i) => i.id === 'lobe:openai');
  assert.ok(
    openai && (openai.officialVariants?.length ?? 0) >= 7,
    'OpenAI must expose >= 7 official SVG variants',
  );
  const safari = ICON_CATALOG.find((i) => i.id === 'eco:eco-safari-color');
  assert.ok(
    safari && (safari.officialVariants?.length ?? 0) >= 3,
    'Safari must expose macOS/iOS/Wordmark variants',
  );
});

test('TECH_LEADERS contains at least 100 verified local Wikimedia portraits across AI, CEO, Legends, and Creators groups', () => {
  assert.ok(TECH_LEADERS.length >= 100, `Expected >= 100 leaders, got ${TECH_LEADERS.length}`);
  const slugs = new Set(TECH_LEADERS.map((l) => l.slug));
  assert.equal(slugs.size, TECH_LEADERS.length, 'Leader slugs must be unique');

  const groups = new Set(TECH_LEADERS.map((l) => l.group));
  assert.deepEqual([...groups].sort(), ['ai', 'ceo', 'creators', 'legends']);

  for (const leader of TECH_LEADERS) {
    assert.ok(
      leader.imageSrc.startsWith('/assets/leaders/'),
      `Expected local asset for ${leader.slug}`,
    );
    assert.ok(
      leader.sourceUrl.startsWith('https://en.wikipedia.org/wiki/'),
      `Expected Wikipedia source URL for ${leader.slug}`,
    );
  }
});

test('SVG and JSX export builders plus contrast color resolver behave deterministically', () => {
  const ruVk = ICON_CATALOG.find((i) => i.id === 'social:ru-vk');
  assert.ok(ruVk, 'Official VK icon must exist');
  assert.equal(getStaticAssetUrl(ruVk, false), '/assets/social-icons/ru-vk.svg');
  assert.ok(buildIconJsxSnippet(ruVk, 36).includes('/assets/social-icons/ru-vk.svg'));

  const brand = ICON_CATALOG.find((i) => i.source === 'simple-icons');
  assert.ok(brand, 'Simple-icons brand entry must exist');
  const brandSvg = buildIconSvgMarkup(brand, 40, true);
  assert.ok(brandSvg.startsWith('<svg') && brandSvg.includes('<path d='));

  assert.equal(resolveBrandColor('000000', true), '#F3F5F8');
  assert.equal(resolveBrandColor('000000', false), '#000000');
  assert.equal(resolveBrandColor('FFFFFF', false), '#111318');
});
