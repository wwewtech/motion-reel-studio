import { BRAND_ICONS, type BrandIconRecord } from './brandIconsData';
import { ECOSYSTEM_ASSETS, type EcosystemAssetRecord } from './ecosystemIconsData';
import { LOBE_ICONS, type LobeIconRecord } from './lobeIconsData';
import { LUCIDE_ICONS, type LucideIconRecord, type LucideNode } from './lucideIconsData';
import { MODERN_AI_ASSETS, type ModernAiAssetRecord } from './modernAiIconsData';
import { SOCIAL_ASSETS, type SocialAssetRecord } from './socialIconsData';
import { LOGO_HISTORY_BY_ICON_ID, type BrandLogoTimeline } from './logoHistoryData';
import { assetUrl, rewriteAssetUrls } from './assetUrl';

export type IconCategoryId =
  | 'all'
  | 'agents'
  | 'ai'
  | 'ecosystems'
  | 'social'
  | 'ru'
  | 'desktop'
  | 'studio3d'
  | 'brand'
  | 'code'
  | 'media'
  | 'data'
  | 'arrows'
  | 'ui';

export type StudioIconKey =
  | 'claude-code'
  | 'claude-glyph'
  | 'codex-app'
  | 'gemini-neon'
  | 'clawd-flat'
  | 'clawd-laptop'
  | 'clawd-thinking'
  | 'clawd-magnifier'
  | 'clawd-checker'
  | 'clawd-visor'
  | 'clawd-question'
  | 'clawd-wrench'
  | 'keycap-1'
  | 'keycap-2'
  | 'keycap-3'
  | 'keycap-4'
  | 'keycap-5'
  | 'brain-3d'
  | 'hourglass-3d'
  | 'wallet-3d'
  | 'folder-3d'
  | 'clipboard-3d'
  | 'speech-3d'
  | 'caterpillar-3d'
  | 'refresh-3d'
  | 'scales-3d'
  | 'receipt-3d'
  | 'doc-pencil-3d'
  | 'notepad-3d'
  | 'laptop-3d'
  | 'pencil-3d'
  | 'puzzle-3d'
  | 'setsquare-3d'
  | 'knot-3d'
  | 'markdown-3d'
  | 'briefcase-3d'
  | 'telegram-official'
  | 'target-3d'
  | 'gear-3d'
  | 'check-green'
  | 'coin-token';

import { localize } from '../i18n/localize';

export interface CatalogOfficialVariant {
  key: string;
  label: string;
  url: string;
  darkUrl?: string;
  isMono: boolean;
  isWordmark?: boolean;
}

export interface CatalogIconItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<IconCategoryId, 'all'>;
  source: 'studio' | 'lobehub' | 'official-svg' | 'simple-icons' | 'lucide' | 'custom';
  sourceLabel?: string;
  hex?: string;
  tags: string;
  studioKey?: StudioIconKey;
  assetDir?: 'lobe-icons' | 'social-icons' | 'modern-ai' | 'ecosystem-icons';
  assetFile?: string;
  assetLightFile?: string;
  assetIsMono?: boolean;
  assetHasDarkVariant?: boolean;
  officialVariants?: CatalogOfficialVariant[];
  logoHistory?: BrandLogoTimeline;
  brandPath?: string;
  lucideNodes?: LucideNode[];
  customSvgText?: string;
  jsxImport: string;
  jsxUsage: string;
}

export interface StudioIconMeta {
  key: StudioIconKey;
  title: string;
  category: 'agents' | 'studio3d';
  tags: string;
  componentName: string;
  propsSnippet?: string;
  importPath: string;
}

export const STUDIO_ICON_METAS: StudioIconMeta[] = [
  {
    key: 'claude-code',
    title: 'Claude Code (Tile)',
    category: 'agents',
    tags: 'anthropic claude ai model agent cli клод',
    componentName: 'ClaudeStarburstIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'claude-glyph',
    title: 'Anthropic Starburst',
    category: 'agents',
    tags: 'anthropic claude starburst glyph ai клод',
    componentName: 'ClaudeStarburstGlyph',
    importPath: './components/motion/Icons',
  },
  {
    key: 'codex-app',
    title: 'OpenAI Codex (App)',
    category: 'agents',
    tags: 'openai codex terminal cli ai model agent кодекс',
    componentName: 'CodexKnotIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'gemini-neon',
    title: 'Google Gemini / Neon',
    category: 'agents',
    tags: 'google gemini neon sparkle star ai model неон',
    componentName: 'NeonSparkleIcon',
    importPath: './components/motion/LightPrimitives',
  },
  {
    key: 'clawd-flat',
    title: 'Clawd CLI (Flat)',
    category: 'agents',
    tags: 'claude clawd mascot pixel agent cli маскот',
    componentName: 'ClawdFlatIcon',
    importPath: './components/motion/LightPrimitives',
  },
  {
    key: 'clawd-laptop',
    title: 'Clawd · Laptop',
    category: 'agents',
    tags: 'claude clawd mascot pixel laptop coding агент',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="laptop" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'clawd-thinking',
    title: 'Clawd · Thinking',
    category: 'agents',
    tags: 'claude clawd mascot thinking cloud размышление',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="thinking" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'clawd-magnifier',
    title: 'Clawd · Audit',
    category: 'agents',
    tags: 'claude clawd mascot search audit поиск',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="magnifier" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'clawd-checker',
    title: 'Clawd · Check',
    category: 'agents',
    tags: 'claude clawd mascot tests check проверка',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="checker" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'clawd-visor',
    title: 'Clawd · Visor',
    category: 'agents',
    tags: 'claude clawd mascot visor focus фокус',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="visor" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'clawd-question',
    title: 'Clawd · Question',
    category: 'agents',
    tags: 'claude clawd mascot question вопрос',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="question" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'clawd-wrench',
    title: 'Clawd · Wrench',
    category: 'agents',
    tags: 'claude clawd mascot fix repair ремонт',
    componentName: 'PixelMascot',
    propsSnippet: 'variant="wrench" time={t}',
    importPath: './components/motion/PixelMascot',
  },
  {
    key: 'keycap-1',
    title: '3D Keycap 1',
    category: 'studio3d',
    tags: 'number keycap 1 step шаг цифра',
    componentName: 'BlueKeycapBadge',
    propsSnippet: 'num={1}',
    importPath: './components/motion/Icons',
  },
  {
    key: 'keycap-2',
    title: '3D Keycap 2',
    category: 'studio3d',
    tags: 'number keycap 2 step шаг цифра',
    componentName: 'BlueKeycapBadge',
    propsSnippet: 'num={2}',
    importPath: './components/motion/Icons',
  },
  {
    key: 'keycap-3',
    title: '3D Keycap 3',
    category: 'studio3d',
    tags: 'number keycap 3 step шаг цифра',
    componentName: 'BlueKeycapBadge',
    propsSnippet: 'num={3}',
    importPath: './components/motion/Icons',
  },
  {
    key: 'keycap-4',
    title: '3D Keycap 4',
    category: 'studio3d',
    tags: 'number keycap 4 step шаг цифра',
    componentName: 'BlueKeycapBadge',
    propsSnippet: 'num={4}',
    importPath: './components/motion/Icons',
  },
  {
    key: 'keycap-5',
    title: '3D Keycap 5',
    category: 'studio3d',
    tags: 'number keycap 5 step шаг цифра',
    componentName: 'BlueKeycapBadge',
    propsSnippet: 'num={5}',
    importPath: './components/motion/Icons',
  },
  {
    key: 'brain-3d',
    title: '3D Blue Brain',
    category: 'studio3d',
    tags: 'brain reasoning thinking ai мозг мышление',
    componentName: 'BlueBrainIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'hourglass-3d',
    title: '3D Sapphire Hourglass',
    category: 'studio3d',
    tags: 'hourglass time session limit время песочные часы',
    componentName: 'BlueHourglassIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'wallet-3d',
    title: '3D Winged Wallet',
    category: 'studio3d',
    tags: 'wallet money tokens cost деньги кошелёк',
    componentName: 'WingedWalletIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'folder-3d',
    title: '3D Blue Folder',
    category: 'studio3d',
    tags: 'folder repo project папка проект',
    componentName: 'BlueFolderIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'clipboard-3d',
    title: '3D Blue Clipboard',
    category: 'studio3d',
    tags: 'clipboard plan spec план тз',
    componentName: 'BlueClipboardIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'speech-3d',
    title: '3D Speech Bubble',
    category: 'studio3d',
    tags: 'chat dialog prompt чат диалог',
    componentName: 'SpeechBubbleIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'caterpillar-3d',
    title: '3D Orange Bug',
    category: 'studio3d',
    tags: 'bug error issue баг ошибка',
    componentName: 'CaterpillarBugIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'refresh-3d',
    title: '3D Refresh Keycap',
    category: 'studio3d',
    tags: 'refresh reset loop повтор сброс',
    componentName: 'RefreshSquareIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'scales-3d',
    title: '3D Balance Scales',
    category: 'studio3d',
    tags: 'scales compare balance сравнение весы',
    componentName: 'BalanceScalesIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'receipt-3d',
    title: '3D Logs Receipt',
    category: 'studio3d',
    tags: 'receipt logs billing логи счёт',
    componentName: 'ReceiptIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'doc-pencil-3d',
    title: '3D Doc & Pencil',
    category: 'studio3d',
    tags: 'doc edit prompt документ правка',
    componentName: 'DocPencilIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'notepad-3d',
    title: '3D Spiral Notepad',
    category: 'studio3d',
    tags: 'notepad notes spec заметки',
    componentName: 'SpiralNotepadIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'laptop-3d',
    title: '3D Blue Laptop',
    category: 'studio3d',
    tags: 'laptop dev code ноутбук разработка',
    componentName: 'BlueLaptopIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'pencil-3d',
    title: '3D Blue Pencil',
    category: 'studio3d',
    tags: 'pencil write edit карандаш',
    componentName: 'BluePencilIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'puzzle-3d',
    title: '3D Blue Puzzle',
    category: 'studio3d',
    tags: 'puzzle architecture module пазл архитектура',
    componentName: 'PuzzleIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'setsquare-3d',
    title: '3D Set Square',
    category: 'studio3d',
    tags: 'ruler measure precision линейка точность',
    componentName: 'SetSquareIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'knot-3d',
    title: '3D Braided Knot',
    category: 'studio3d',
    tags: 'knot context tangle узел контекст',
    componentName: 'BraidedKnotIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'markdown-3d',
    title: '3D Markdown Doc',
    category: 'studio3d',
    tags: 'markdown agents.md claude.md docs',
    componentName: 'MarkdownDocIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'briefcase-3d',
    title: '3D Blue Briefcase',
    category: 'studio3d',
    tags: 'briefcase skills tools скиллы инструменты',
    componentName: 'BriefcaseIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'telegram-official',
    title: 'Telegram Official',
    category: 'studio3d',
    tags: 'telegram channel тгк канал',
    componentName: 'TelegramPlaneIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'target-3d',
    title: '3D Orange Target',
    category: 'studio3d',
    tags: 'target goal aim цель фокус',
    componentName: 'TargetIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'gear-3d',
    title: '3D Blue Gear',
    category: 'studio3d',
    tags: 'gear settings config шестерёнка настройки',
    componentName: 'GearIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'check-green',
    title: 'Green Check Badge',
    category: 'studio3d',
    tags: 'check ok done success галочка готово',
    componentName: 'GreenCheckIcon',
    importPath: './components/motion/Icons',
  },
  {
    key: 'coin-token',
    title: '3D Token Coin',
    category: 'studio3d',
    tags: 'coin token billing монета токен',
    componentName: 'TokenCoinIcon',
    importPath: './components/motion/Icons',
  },
];

// Merge fresh 2026 svgl.app / official variants onto matching LobeHub brands so each brand exposes up to 7 official SVG variants without grid duplicates
const MODERN_MERGE_TO_LOBE: Record<string, string> = {
  'svgl-claude-code': 'claudecode',
  'svgl-claude-ai': 'claude',
  'svgl-codex': 'codex',
  'svgl-cursor': 'cursor',
  'svgl-windsurf': 'windsurf',
  'svgl-devin': 'devin',
  'svgl-lovable': 'lovable',
  'svgl-v0': 'v0',
  'svgl-replit': 'replit',
  'svgl-openrouter': 'openrouter',
  'svgl-model-context-protocol': 'mcp',
  'svgl-grok': 'grok',
  'svgl-xai': 'xai',
  'svgl-deepseek': 'deepseek',
  'svgl-openai': 'openai',
  'svgl-anthropic': 'anthropic',
  'svgl-gemini': 'gemini',
  'svgl-mistral-ai': 'mistral',
  'svgl-perplexity-ai': 'perplexity',
  'svgl-kimi': 'kimi',
  'svgl-qwen': 'qwen',
  'svgl-nvidia': 'nvidia',
  'svgl-opencode': 'opencode',
  'svgl-openclaw': 'openclaw',
  'svgl-kilo-code': 'kilocode',
  'svgl-kiro': 'kiro',
  'svgl-manus': 'manus',
  'svgl-mastra': 'mastra',
  'svgl-firecrawl': 'firecrawl',
  'svgl-ollama': 'ollama',
  'svgl-cerebras': 'cerebras',
  'svgl-open-webui': 'openwebui',
  'elevenlabs-official': 'elevenlabs',
};

const ECO_MERGE_TO_LOBE: Record<string, string> = {
  'eco-openai-suite': 'openai',
  'eco-dalle-color': 'dalle',
  'eco-sora-official': 'sora',
};

// Simple-icons slugs superseded by fresh 2026 multi-variant full-color SVGs (svgl / dashboard-icons / thesvg)
const SUPERSEDED_SIMPLE_ICON_SLUGS = new Set([
  'zedindustries',
  'ghostty',
  'linear',
  'raycast',
  'arc',
  'obsidian',
  'posthog',
  'supabase',
  'turso',
  'upstash',
  'warp',
  'sourcegraph',
  'habr',
  'youtubeshorts',
  'youtubemusic',
  'rumble',
  'peertube',
  'douban',
  'zhihu',
  'mattermost',
  'zulip',
  'clubhouse',
  'tumblr',
  'flickr',
  '500px',
  'deviantart',
  'artstation',
  'pixiv',
  'kofi',
  'buymeacoffee',
  'gumroad',
  'onlyfans',
  'medium',
  'quora',
  'hashnode',
  'goodreads',
  'letterboxd',
  'soundcloud',
  'applemusic',
  'applepodcasts',
  'bandcamp',
  'mixcloud',
  'strava',
  'meetup',
  'yelp',
  'unsplash',
  'imgur',
  '9gag',
  'lemmy',
  'misskey',
  'pixelfed',
  'farcaster',
  'nextdoor',
  'glassdoor',
  'linktree',
  'carrd',
  'feedly',
  'kickstarter',
  'tmux',
  'fishshell',
  'gnubash',
  'neovim',
  'vim',
  'gnuemacs',
  'tailscale',
  'wireguard',
  'nixos',
  'xcode',
  'androidstudio',
  'googlechrome',
  'safari',
  'opera',
  'podman',
  'flatpak',
  'snapcraft',
  'loom',
  'hyprland',
  'wayland',
  'macos',
  'ubuntu',
  'archlinux',
  'debian',
  'fedora',
  'kalilinux',
  'alpinelinux',
  'popos',
  'endeavouros',
  'freebsd',
  'raspberrypi',
  'googleanalytics',
  'paypal',
  'android',
]);

function toPascalCase(slug: string): string {
  return slug
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('');
}

const RU_CATEGORY_KEYWORDS: Record<Exclude<IconCategoryId, 'all'>, string> = {
  agents: 'агент ai agent cli terminal shell консоль терминал mcp harness харнесс',
  ai: 'ии нейросеть модель llm provider ai openai chatgpt',
  ecosystems: 'google apple ios macos linux экосистема гугл эппл айос макос линукс os сервисы',
  social:
    'соцсеть соцсети social network messenger мессенджер медиа видео подкаст сша европа китай азия',
  ru: 'россия рф российские соцсети бренд сервис russian ru',
  desktop: 'десктоп desktop ide editor app приложение редактор браузер ос',
  studio3d: '3d студия видео стандарт motion',
  brand: 'бренд логотип сервис стек облако dev cloud',
  code: 'код терминал безопасность гит сервер',
  media: 'видео звук медиа графика дизайн',
  data: 'данные метрики график деньги время',
  arrows: 'стрелка переход навигация поток',
  ui: 'интерфейс кнопка иконка ui',
};

function mapModernCategory(cat: ModernAiAssetRecord['category']): Exclude<IconCategoryId, 'all'> {
  return cat === 'dev' ? 'brand' : cat;
}

function mapEcosystemCategory(eco: EcosystemAssetRecord): Exclude<IconCategoryId, 'all'> {
  if (eco.ecosystem === 'openai') return 'ai';
  if (eco.slug === 'eco-google-antigravity') return 'agents';
  return 'ecosystems';
}

/** Rewrites every asset URL the item exposes for the deployment base. */
function withBaseAssetUrls(item: CatalogIconItem): CatalogIconItem {
  return {
    ...item,
    officialVariants: item.officialVariants?.map((variant) => ({
      ...variant,
      url: assetUrl(variant.url),
      darkUrl: variant.darkUrl ? assetUrl(variant.darkUrl) : variant.darkUrl,
    })),
    ...(item.logoHistory
      ? {
          logoHistory: {
            ...item.logoHistory,
            eras: item.logoHistory.eras.map((era) => ({ ...era, url: assetUrl(era.url) })),
          },
        }
      : {}),
    jsxImport: rewriteAssetUrls(item.jsxImport),
    jsxUsage: rewriteAssetUrls(item.jsxUsage),
  };
}

function buildCatalog(): CatalogIconItem[] {
  // Collect merged 2026 variants keyed by LobeHub slug
  const mergedVariantsByLobe = new Map<string, CatalogOfficialVariant[]>();
  const standaloneModern: ModernAiAssetRecord[] = [];
  const standaloneEcosystem: EcosystemAssetRecord[] = [];

  for (const m of MODERN_AI_ASSETS) {
    const targetLobe = MODERN_MERGE_TO_LOBE[m.slug];
    if (targetLobe) {
      const existing = mergedVariantsByLobe.get(targetLobe) ?? [];
      for (const v of m.variants) {
        existing.push({
          key: `2026-${v.key}`,
          label: `2026 ${v.label}`,
          url: `/assets/modern-ai/${v.file}`,
          isMono: v.isMono,
          isWordmark: v.key.includes('wordmark'),
        });
      }
      mergedVariantsByLobe.set(targetLobe, existing);
    } else {
      standaloneModern.push(m);
    }
  }

  for (const e of ECOSYSTEM_ASSETS) {
    const targetLobe = ECO_MERGE_TO_LOBE[e.slug];
    if (targetLobe) {
      const existing = mergedVariantsByLobe.get(targetLobe) ?? [];
      for (const v of e.variants) {
        existing.push({
          key: `eco-${v.key}`,
          label: `Official ${v.label}`,
          url: `/assets/ecosystem-icons/${v.file}`,
          isMono: v.isMono,
          isWordmark: Boolean(v.isWordmark || v.key.includes('wordmark')),
        });
      }
      mergedVariantsByLobe.set(targetLobe, existing);
    } else {
      standaloneEcosystem.push(e);
    }
  }

  const studioItems: CatalogIconItem[] = STUDIO_ICON_METAS.map((m) => ({
    id: `studio:${m.key}`,
    slug: m.key,
    title: m.title,
    category: m.category,
    source: 'studio',
    sourceLabel: 'Studio 3D / Brand',
    tags: `${m.title} ${m.key} ${m.tags} ${RU_CATEGORY_KEYWORDS[m.category]}`.toLowerCase(),
    studioKey: m.key,
    jsxImport: `import { ${m.componentName} } from '${m.importPath}';`,
    jsxUsage: m.propsSnippet
      ? `<${m.componentName} ${m.propsSnippet} size={40} />`
      : `<${m.componentName} size={40} />`,
  }));

  const modernItems: CatalogIconItem[] = standaloneModern.map((m) => {
    const cat = mapModernCategory(m.category);
    const officialVariants: CatalogOfficialVariant[] = m.variants.map((v) => ({
      key: v.key,
      label: v.label,
      url: `/assets/modern-ai/${v.file}`,
      isMono: v.isMono,
      isWordmark: Boolean(v.isWordmark || v.key.includes('wordmark')),
    }));
    return {
      id: `modern:${m.slug}`,
      slug: m.slug,
      title: m.title,
      category: cat,
      source: 'official-svg',
      sourceLabel: m.sourceLabel,
      assetDir: 'modern-ai',
      assetFile: m.file,
      assetLightFile: m.lightFile,
      assetIsMono: m.isMono,
      officialVariants,
      tags: `${m.title} ${m.slug} ${m.tags} 2026 official ${officialVariants.map((v) => v.label).join(' ')} ${RU_CATEGORY_KEYWORDS[cat]}`.toLowerCase(),
      jsxImport: `// ${m.sourceLabel} (/assets/modern-ai/${m.file})`,
      jsxUsage: `<img src="/assets/modern-ai/${m.file}" width={32} height={32} alt="${m.title}" />`,
    };
  });

  const lobeItems: CatalogIconItem[] = LOBE_ICONS.map((l: LobeIconRecord) => {
    const lobeVariants: CatalogOfficialVariant[] = (l.variants ?? []).map((v) => ({
      key: v.key,
      label: v.label,
      url: `/assets/lobe-icons/${v.file}`,
      darkUrl: v.hasDarkVariant ? `/assets/lobe-icons/dark/${v.file}` : undefined,
      isMono: v.isMono,
      isWordmark: v.key.includes('text') || v.key.includes('brand'),
    }));
    const extra2026 = mergedVariantsByLobe.get(l.slug) ?? [];
    const officialVariants = [...lobeVariants, ...extra2026];

    return {
      id: `lobe:${l.slug}`,
      slug: l.slug,
      title: l.title,
      category: l.category,
      source: 'lobehub',
      sourceLabel: extra2026.length > 0 ? 'LobeHub + svgl 2026 (SVG)' : 'LobeHub Icons (SVG)',
      assetDir: 'lobe-icons',
      assetFile: l.file,
      assetIsMono: l.isMono,
      assetHasDarkVariant: l.hasDarkVariant,
      officialVariants,
      tags: `${l.title} ${l.slug} lobehub ${l.hasColor ? 'color цветная' : 'mono'} ${
        extra2026.length > 0 ? '2026 svgl wordmark' : ''
      } ${officialVariants.map((v) => v.label).join(' ')} ${RU_CATEGORY_KEYWORDS[l.category]}`.toLowerCase(),
      jsxImport: `// LobeHub official SVG (/assets/lobe-icons/${l.file})`,
      jsxUsage: `<img src="/assets/lobe-icons/${l.file}" width={32} height={32} alt="${l.title}" />`,
    };
  });

  const socialItems: CatalogIconItem[] = SOCIAL_ASSETS.map((s: SocialAssetRecord) => ({
    id: `social:${s.slug}`,
    slug: s.slug,
    title: s.title,
    category: s.category,
    source: 'official-svg',
    sourceLabel: s.sourceLabel,
    assetDir: 'social-icons',
    assetFile: s.file,
    assetIsMono: s.isMono,
    assetHasDarkVariant: s.hasDarkVariant,
    officialVariants: [
      {
        key: 'default',
        label: s.isMono ? 'Моно' : 'Цветная',
        url: `/assets/social-icons/${s.file}`,
        darkUrl: s.hasDarkVariant ? `/assets/social-icons/dark/${s.file}` : undefined,
        isMono: s.isMono,
      },
    ],
    tags: `${s.title} ${s.slug} ${s.tags} ${RU_CATEGORY_KEYWORDS[s.category]}`.toLowerCase(),
    jsxImport: `// ${s.sourceLabel} (/assets/social-icons/${s.file})`,
    jsxUsage: `<img src="/assets/social-icons/${s.file}" width={32} height={32} alt="${s.title}" />`,
  }));

  const brandItems: CatalogIconItem[] = BRAND_ICONS.filter(
    (b) => !SUPERSEDED_SIMPLE_ICON_SLUGS.has(b.slug),
  ).map((b: BrandIconRecord) => ({
    id: `brand:${b.slug}`,
    slug: b.slug,
    title: b.title,
    category: b.category,
    source: 'simple-icons',
    sourceLabel: 'simple-icons (SVG)',
    hex: b.hex,
    brandPath: b.path,
    tags: `${b.title} ${b.slug} ${b.hex} simple-icons ${RU_CATEGORY_KEYWORDS[b.category]}`.toLowerCase(),
    jsxImport: `import { BRAND_ICONS } from './library/brandIconsData';`,
    jsxUsage: `<svg width={32} height={32} viewBox="0 0 24 24" fill="#${b.hex}"><path d="${b.path.slice(0, 48)}..." /></svg>`,
  }));

  const lucideItems: CatalogIconItem[] = LUCIDE_ICONS.map((l: LucideIconRecord) => {
    const comp = toPascalCase(l.slug);
    return {
      id: `lucide:${l.slug}`,
      slug: l.slug,
      title: l.title,
      category: l.category,
      source: 'lucide',
      sourceLabel: 'lucide-react (SVG)',
      lucideNodes: l.nodes,
      tags: `${l.title} ${l.slug} ${comp} lucide ${RU_CATEGORY_KEYWORDS[l.category]}`.toLowerCase(),
      jsxImport: `import { ${comp} } from 'lucide-react';`,
      jsxUsage: `<${comp} size={28} strokeWidth={2} />`,
    };
  });

  const ecosystemItems: CatalogIconItem[] = standaloneEcosystem.map((e) => {
    const cat = mapEcosystemCategory(e);
    const officialVariants: CatalogOfficialVariant[] = e.variants.map((v) => ({
      key: v.key,
      label: v.label,
      url: `/assets/ecosystem-icons/${v.file}`,
      isMono: v.isMono,
      isWordmark: Boolean(v.isWordmark || v.key.includes('wordmark')),
    }));
    return {
      id: `eco:${e.slug}`,
      slug: e.slug,
      title: e.title,
      category: cat,
      source: 'official-svg',
      sourceLabel: e.sourceLabel,
      assetDir: 'ecosystem-icons',
      assetFile: e.file,
      assetLightFile: e.lightFile,
      assetIsMono: e.isMono,
      officialVariants,
      tags: `${e.title} ${e.slug} ${e.tags} ${officialVariants.map((v) => v.label).join(' ')} ${RU_CATEGORY_KEYWORDS[cat]}`.toLowerCase(),
      jsxImport: `// ${e.sourceLabel} (/assets/ecosystem-icons/${e.file})`,
      jsxUsage: `<img src="/assets/ecosystem-icons/${e.file}" width={32} height={32} alt="${e.title}" />`,
    };
  });

  const studioAi = studioItems.filter((i) => i.category === 'agents');
  const studio3d = studioItems.filter((i) => i.category === 'studio3d');
  const modernAgents = modernItems.filter((i) => i.category === 'agents');
  const modernAi = modernItems.filter((i) => i.category === 'ai');
  const modernDesktop = modernItems.filter((i) => i.category === 'desktop');
  const modernBrand = modernItems.filter((i) => i.category === 'brand');
  const ecoAgents = ecosystemItems.filter((i) => i.category === 'agents');
  const ecoAi = ecosystemItems.filter((i) => i.category === 'ai');
  const ecoMain = ecosystemItems.filter((i) => i.category === 'ecosystems');
  const lobeAgents = lobeItems.filter((i) => i.category === 'agents');
  const lobeAi = lobeItems.filter((i) => i.category === 'ai');
  const lobeDesktop = lobeItems.filter((i) => i.category === 'desktop');
  const socialGlobalColor = socialItems.filter((i) => i.category === 'social');
  const socialRuColor = socialItems.filter((i) => i.category === 'ru');
  const siCli = brandItems.filter((i) => i.category === 'agents');
  const siSocial = brandItems.filter((i) => i.category === 'social');
  const siRu = brandItems.filter((i) => i.category === 'ru');
  const siDesktop = brandItems.filter((i) => i.category === 'desktop');
  const siBrand = brandItems.filter((i) => i.category === 'brand');

  const assembled = [
    ...modernAgents,
    ...ecoAgents,
    ...studioAi,
    ...lobeAgents,
    ...ecoAi,
    ...ecoMain,
    ...socialGlobalColor,
    ...socialRuColor,
    ...siRu,
    ...modernAi,
    ...lobeAi,
    ...siCli,
    ...siSocial,
    ...modernDesktop,
    ...lobeDesktop,
    ...siDesktop,
    ...studio3d,
    ...modernBrand,
    ...siBrand,
    ...lucideItems,
  ];

  // Cross-share official SVG variants across sibling catalog items representing the same brand/tool
  const SIBLING_VARIANT_GROUPS: string[][] = [
    ['modern:langfuse', 'lobe:langfuse'],
    ['modern:tavily-ai', 'lobe:tavily'],
    ['modern:greptile', 'lobe:greptile'],
    ['modern:amp-sourcegraph', 'lobe:amp', 'modern:svgl-sourcegraph'],
    ['modern:svgl-obsidian', 'lobe:obsidian'],
    ['eco:eco-google-antigravity', 'lobe:antigravity'],
    ['eco:eco-apple-official', 'lobe:apple'],
    ['social:ru-yandex', 'lobe:yandex'],
    ['social:cn-alibaba', 'lobe:alibaba', 'lobe:alibabacloud'],
    ['social:cn-tencent', 'lobe:tencent', 'lobe:tencentcloud'],
    ['social:x-official', 'social:twitter-classic'],
    ['social:eu-proton', 'social:eu-proton-mail'],
    ['eco:eco-swift-color', 'brand:swift'],
    ['eco:eco-flutter-color', 'brand:flutter'],
    ['eco:eco-tensorflow-color', 'brand:tensorflow'],
    ['eco:eco-ios-color', 'brand:ios'],
    ['social:eu-vivaldi', 'brand:vivaldi'],
    ['eco:eco-shazam', 'brand:shazam'],
    ['eco:eco-linux-tux', 'brand:linux'],
    ['modern:svgl-zen-browser', 'brand:zenbrowser'],
    ['modern:svgl-neon', 'brand:neon'],
    ['modern:svgl-convex', 'brand:convex'],
    ['modern:svgl-firebase-studio', 'brand:firebase'],
  ];

  const byId = new Map(assembled.map((i) => [i.id, i]));
  for (const group of SIBLING_VARIANT_GROUPS) {
    const collected: CatalogOfficialVariant[] = [];
    const seenUrls = new Set<string>();
    for (const id of group) {
      const item = byId.get(id);
      if (!item?.officialVariants) continue;
      for (const v of item.officialVariants) {
        if (!seenUrls.has(v.url)) {
          seenUrls.add(v.url);
          collected.push(v);
        }
      }
    }
    if (collected.length > 1) {
      for (const id of group) {
        const item = byId.get(id);
        if (!item) continue;
        const own = item.officialVariants ?? [];
        const ownUrls = new Set(own.map((v) => v.url));
        const extras = collected
          .filter((v) => !ownUrls.has(v.url))
          .map((v, idx) => ({
            ...v,
            key: `sibling-${idx}-${v.key}`,
          }));
        item.officialVariants = [...own, ...extras];
      }
    }
  }

  return assembled.map((item) => {
    const timeline = LOGO_HISTORY_BY_ICON_ID.get(item.id);
    if (!timeline) return withBaseAssetUrls(item);
    const eraKeywords = timeline.eras.map((e) => `${e.years} ${e.label} ${e.stage}`).join(' ');
    const historicalVariants: CatalogOfficialVariant[] = timeline.eras.map((e) => ({
      key: `history:${e.key}`,
      label: `${e.years} · ${e.label}`,
      url: e.url,
      isMono: Boolean(e.isMono),
      isWordmark: false,
    }));
    const existingVariants = item.officialVariants ?? [];
    const baseVariants: CatalogOfficialVariant[] =
      existingVariants.length > 0
        ? existingVariants
        : item.assetDir && item.assetFile
          ? [
              {
                key: 'default',
                label: item.assetIsMono ? 'Моно' : 'Актуальная',
                url: `/assets/${item.assetDir}/${item.assetFile}`,
                darkUrl: item.assetHasDarkVariant
                  ? `/assets/${item.assetDir}/dark/${item.assetFile}`
                  : undefined,
                isMono: Boolean(item.assetIsMono),
              },
            ]
          : [];

    return withBaseAssetUrls({
      ...item,
      logoHistory: timeline,
      officialVariants: [...baseVariants, ...historicalVariants],
      tags: `${item.tags} история логотипа эволюция ретро старый самый первый history logo evolution old first ${eraKeywords}`.toLowerCase(),
    });
  });
}

export const ICON_CATALOG: CatalogIconItem[] = buildCatalog();

export const ICONS_WITH_HISTORY_COUNT = ICON_CATALOG.filter((i) => Boolean(i.logoHistory)).length;

export const TOTAL_OFFICIAL_SVG_VARIANTS = ICON_CATALOG.reduce((sum, item) => {
  if (item.officialVariants && item.officialVariants.length > 0) {
    return sum + item.officialVariants.length;
  }
  return sum + 1;
}, 0);

export interface CategoryMeta {
  id: IconCategoryId;
  label: string;
  count: number;
}

export const ICON_CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'Все иконки', count: ICON_CATALOG.length },
  {
    id: 'agents',
    label: 'AI-агенты и CLI',
    count: ICON_CATALOG.filter((i) => i.category === 'agents').length,
  },
  {
    id: 'ai',
    label: 'AI-модели и OpenAI',
    count: ICON_CATALOG.filter((i) => i.category === 'ai').length,
  },
  {
    id: 'ecosystems',
    label: 'Google · Apple · Linux',
    count: ICON_CATALOG.filter((i) => i.category === 'ecosystems').length,
  },
  {
    id: 'social',
    label: 'Соцсети и мессенджеры',
    count: ICON_CATALOG.filter((i) => i.category === 'social').length,
  },
  {
    id: 'ru',
    label: 'РФ соцсети и бренды',
    count: ICON_CATALOG.filter((i) => i.category === 'ru').length,
  },
  {
    id: 'desktop',
    label: 'Desktop и IDE',
    count: ICON_CATALOG.filter((i) => i.category === 'desktop').length,
  },
  {
    id: 'studio3d',
    label: '3D-пак студии',
    count: ICON_CATALOG.filter((i) => i.category === 'studio3d').length,
  },
  {
    id: 'brand',
    label: 'Dev, Cloud и стек',
    count: ICON_CATALOG.filter((i) => i.category === 'brand').length,
  },
  {
    id: 'code',
    label: 'Код и системы',
    count: ICON_CATALOG.filter((i) => i.category === 'code').length,
  },
  {
    id: 'data',
    label: 'Метрики и финансы',
    count: ICON_CATALOG.filter((i) => i.category === 'data').length,
  },
  {
    id: 'media',
    label: 'Видео и дизайн',
    count: ICON_CATALOG.filter((i) => i.category === 'media').length,
  },
  {
    id: 'arrows',
    label: 'Стрелки и потоки',
    count: ICON_CATALOG.filter((i) => i.category === 'arrows').length,
  },
  { id: 'ui', label: 'UI-элементы', count: ICON_CATALOG.filter((i) => i.category === 'ui').length },
];

export function filterIconCatalog(
  items: CatalogIconItem[],
  query: string,
  category: IconCategoryId,
  onlyWithHistory = false,
  locale: 'ru' | 'en' = 'ru',
): CatalogIconItem[] {
  const q = query.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
  return items.filter((item) => {
    if (onlyWithHistory && !item.logoHistory) return false;
    if (category !== 'all' && item.category !== category) return false;
    if (tokens.length === 0) return true;
    if (locale === 'en') {
      // Russian tags are the canonical index; English users also search the
      // localized title and translated tag words.
      const translated = item.tags
        .split(/\s+/)
        .map((word) => localize('en', word))
        .join(' ');
      const haystack = `${item.tags} ${localize('en', item.title)} ${translated}`;
      return tokens.every((tok) => haystack.includes(tok));
    }
    return tokens.every((tok) => item.tags.includes(tok));
  });
}

export function getStaticAssetUrl(
  item: CatalogIconItem,
  darkSurface = false,
  variantOverride?: CatalogOfficialVariant | null,
): string | null {
  if (variantOverride) {
    if (darkSurface && variantOverride.darkUrl) return assetUrl(variantOverride.darkUrl);
    return assetUrl(variantOverride.url);
  }
  if (!item.assetDir || !item.assetFile) return null;
  if (!darkSurface && item.assetLightFile) {
    return assetUrl(`/assets/${item.assetDir}/${item.assetLightFile}`);
  }
  if (darkSurface && item.assetHasDarkVariant) {
    return assetUrl(`/assets/${item.assetDir}/dark/${item.assetFile}`);
  }
  return assetUrl(`/assets/${item.assetDir}/${item.assetFile}`);
}

/** Generates valid, standalone SVG markup for clipboard export */
export interface IconSnippetOptions {
  /** Title used in `alt` / `aria-label`, already localized when exported. */
  title?: string;
  /** Variant label used next to the title, already localized when exported. */
  variantLabel?: string;
  /** Replaces the catalog's JSX usage line (e.g. with a localized `alt`). */
  usage?: string;
  /** Replaces the catalog's JSX import comment. */
  importComment?: string;
}

export function buildIconSvgMarkup(
  item: CatalogIconItem,
  size = 32,
  darkSurface = true,
  variantOverride?: CatalogOfficialVariant | null,
  options: IconSnippetOptions = {},
): string {
  const title = options.title ?? item.title;
  const variantLabel = options.variantLabel ?? variantOverride?.label;
  if (variantOverride) {
    const overrideUrl = getStaticAssetUrl(item, darkSurface, variantOverride);
    if (overrideUrl) {
      return `<img src="${overrideUrl}" width="${size}" height="${size}" alt="${title} (${variantLabel})" />`;
    }
  }
  if (item.source === 'custom' && item.customSvgText) {
    return item.customSvgText;
  }
  if (item.source === 'simple-icons' && item.brandPath) {
    const fill = resolveBrandColor(item.hex ?? 'FFFFFF', darkSurface);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}"><title>${title}</title><path d="${item.brandPath}" /></svg>`;
  }
  if (item.source === 'lucide' && item.lucideNodes) {
    const stroke = darkSurface ? '#F3F5F8' : '#111318';
    const inner = item.lucideNodes
      .map(([tag, attrs]) => {
        const attrStr = Object.entries(attrs)
          .map(([k, v]) => `${k}="${String(v)}"`)
          .join(' ');
        return `<${tag} ${attrStr} />`;
      })
      .join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  }
  const url = getStaticAssetUrl(item, darkSurface, variantOverride);
  if (url) {
    return `<img src="${url}" width="${size}" height="${size}" alt="${title}" />`;
  }
  return `${options.importComment ?? item.jsxImport}\n${options.usage ?? item.jsxUsage}`;
}

export function buildIconJsxSnippet(
  item: CatalogIconItem,
  size = 32,
  variantOverride?: CatalogOfficialVariant | null,
  options: IconSnippetOptions = {},
): string {
  const title = options.title ?? item.title;
  const variantLabel = options.variantLabel ?? variantOverride?.label;
  if (variantOverride) {
    const overrideUrl = getStaticAssetUrl(item, false, variantOverride);
    if (overrideUrl) {
      return `<img src="${overrideUrl}" width={${size}} height={${size}} alt="${title} (${variantLabel})" />`;
    }
  }
  if (item.source === 'custom' && item.customSvgText) {
    return item.customSvgText;
  }
  if (item.source === 'simple-icons' && item.brandPath) {
    return `<svg width={${size}} height={${size}} viewBox="0 0 24 24" fill="#${item.hex ?? 'FFFFFF'}" aria-label="${title}">\n  <path d="${item.brandPath}" />\n</svg>`;
  }
  const url = getStaticAssetUrl(item, false, variantOverride);
  if (url) {
    return `<img src="${url}" width={${size}} height={${size}} alt="${title}" />`;
  }
  return `${options.importComment ?? item.jsxImport}\n${(options.usage ?? item.jsxUsage).replace(/size=\{\d+\}/, `size={${size}}`)}`;
}

/** Ensures dark monochrome brand logos (e.g. #000000 GitHub/Vercel/Apple/Cursor) remain crisp on dark studio surfaces */
export function resolveBrandColor(hex: string, darkSurface: boolean): string {
  const clean = hex.replace(/^#/, '');
  if (clean.length !== 6) return darkSurface ? '#F3F5F8' : '#111318';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  if (darkSurface && lum < 0.26) return '#F3F5F8';
  if (!darkSurface && lum > 0.88) return '#111318';
  return `#${clean}`;
}
