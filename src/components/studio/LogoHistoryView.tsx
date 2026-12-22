import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  History,
  Moon,
  Search,
  Sparkles,
  Sun,
  Wand2,
  X,
} from 'lucide-react';
import { ICON_CATALOG, type CatalogIconItem } from '../../library/iconCatalog';
import {
  getStageLabelRu,
  LOGO_HISTORY_TIMELINES,
  TOTAL_LOGO_HISTORY_ERAS,
  type BrandLogoTimeline,
  type LogoHistoryEra,
} from '../../library/logoHistoryData';

type HistoryGroupId = 'all' | 'tech' | 'google' | 'social' | 'ru' | 'dev';

interface LogoHistoryViewProps {
  onOpenIconInCatalog?: (iconId: string, eraKey?: string) => void;
  onOpenEraInForge?: (item: CatalogIconItem, variantKey: string) => void;
}

const GROUP_BRAND_KEYS: Record<Exclude<HistoryGroupId, 'all'>, Set<string>> = {
  tech: new Set([
    'apple',
    'google',
    'openai',
    'microsoft',
    'ibm',
    'intel',
    'amd',
    'nvidia',
    'adobe',
    'android',
    'xiaomi',
    'airbnb',
    'duolingo',
    'google-gemini',
    'google-deepmind',
    'microsoft-copilot',
    'claude-ai',
    'replit',
    'meta',
    'huggingface',
    'perplexity',
    'alibaba',
    'tencent',
    'oppo',
    'vivo',
    'oneplus',
    'naver',
    'rakuten',
    'arm',
    'qualcomm',
    'uber',
    'shopify',
    'macos',
    'ios',
    'app-store',
    'apple-music',
    'icloud',
    'siri',
    'swift',
  ]),
  google: new Set([
    'google',
    'youtube',
    'chrome',
    'gmail',
    'google-drive',
    'google-maps',
    'google-photos',
    'google-play',
    'google-calendar',
    'google-chat',
    'google-docs',
    'google-sheets',
    'google-slides',
    'google-forms',
    'google-wallet',
    'google-gemini',
    'google-deepmind',
    'google-meet',
    'google-ads',
    'google-workspace',
    'google-pay',
    'google-translate',
    'google-earth',
    'google-analytics',
    'google-news',
    'android',
    'firebase',
    'tensorflow',
    'flutter',
  ]),
  social: new Set([
    'facebook',
    'messenger',
    'instagram',
    'twitter-x',
    'telegram',
    'whatsapp',
    'viber',
    'skype',
    'discord',
    'slack',
    'linkedin',
    'spotify',
    'twitch',
    'patreon',
    'medium',
    'wechat',
    'youtube',
    'tiktok',
    'reddit',
    'pinterest',
    'vimeo',
    'dribbble',
    'behance',
    'zoom',
    'microsoft-teams',
    'google-meet',
    'wise',
    'revolut',
    'klarna',
    'proton-mail',
    'tutanota',
    'dailymotion',
    'deezer',
    'soundcloud',
    'tumblr',
    'quora',
    'flickr',
    'deviantart',
    'imgur',
    'kickstarter',
    'yelp',
    'strava',
    'upwork',
    'fiverr',
    'tinder',
    'foursquare',
    'tripadvisor',
    'roblox',
    'shazam',
    'tidal',
    'lastfm',
    'bilibili',
    'naver',
  ]),
  ru: new Set([
    'vk',
    'vk-music',
    'yandex',
    'mts',
    'beeline',
    'megafon',
    'sber',
    'tbank',
    'mailru',
    'odnoklassniki',
    'rutube',
    'avito',
    'kinopoisk',
    'dzen',
    'yumoney',
    'ozon',
    'alfa-bank',
    'vtb',
    'kaspersky',
    '2gis',
    'russian-post',
    'ivi',
    'gosuslugi',
    'dodo-pizza',
    '1c',
    'yandex-go',
    'yandex-music',
  ]),
  dev: new Set([
    'firefox',
    'opera',
    'brave',
    'vivaldi',
    'tor',
    'ubuntu',
    'fedora',
    'linux-mint',
    'redhat',
    'debian',
    'arch-linux',
    'kali-linux',
    'opensuse',
    'centos',
    'gnome',
    'kde',
    'freebsd',
    'linux-tux',
    'github',
    'github-copilot',
    'gitlab',
    'docker',
    'kubernetes',
    'python',
    'kotlin',
    'golang',
    'rust',
    'php',
    'typescript',
    'nodejs',
    'react',
    'angular',
    'mongodb',
    'postgresql',
    'redis',
    'firebase',
    'jetbrains',
    'vscode',
    'unity',
    'godot',
    'unreal-engine',
    'blender',
    'autodesk',
    'vlc',
    '1password',
    'bitwarden',
    'vercel',
    'paypal',
    'stripe',
    'steam',
    'playstation',
    'wordpress',
    'jira',
    'trello',
    'zendesk',
  ]),
};

const GROUPS: { id: HistoryGroupId; label: string }[] = [
  { id: 'all', label: 'Все бренды' },
  { id: 'tech', label: 'AI и BigTech' },
  { id: 'google', label: 'Экосистема Google' },
  { id: 'social', label: 'Соцсети и мессенджеры' },
  { id: 'ru', label: 'Российские бренды' },
  { id: 'dev', label: 'Браузеры · Linux · Dev' },
];

const QUICK_HISTORY_QUERIES = [
  'Apple',
  'Google',
  'OpenAI',
  'Microsoft',
  'VK',
  'МТС',
  'Т-Банк',
  'Instagram',
  'Firefox',
  '1976',
  '1998',
] as const;

function getStageTextClass(stage: LogoHistoryEra['stage']): string {
  if (stage === 'first') return 'text-[#F4A662]';
  if (stage === 'new') return 'text-[#76C88C]';
  return 'text-[#9BA3B2]';
}

export const LogoHistoryView: React.FC<LogoHistoryViewProps> = ({
  onOpenIconInCatalog,
  onOpenEraInForge,
}) => {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<HistoryGroupId>('all');
  const [darkSurface, setDarkSurface] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const iconById = useMemo(() => {
    const map = new Map<string, CatalogIconItem>();
    for (const item of ICON_CATALOG) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const filtered = useMemo<BrandLogoTimeline[]>(() => {
    const q = query.trim().toLowerCase();
    return LOGO_HISTORY_TIMELINES.filter((timeline) => {
      if (group !== 'all' && !GROUP_BRAND_KEYS[group].has(timeline.brandKey)) {
        return false;
      }
      if (!q) return true;
      const hay = [
        timeline.brandName,
        timeline.brandKey,
        ...timeline.eras.map((e) => `${e.years} ${e.label} ${getStageLabelRu(e.stage)}`),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    });
  }, [query, group]);

  const handleCopyEra = async (
    brand: BrandLogoTimeline,
    era: LogoHistoryEra,
    mode: 'svg' | 'jsx',
  ) => {
    const key = `${brand.brandKey}:${era.key}:${mode}`;
    let payload = `<img src="${era.url}" width={48} height={48} alt="${brand.brandName} (${era.years})" />`;
    if (mode === 'svg' && era.format === 'svg') {
      try {
        const res = await fetch(era.url);
        if (res.ok) {
          payload = await res.text();
        }
      } catch {
        // Fallback to img tag
      }
    } else if (mode === 'svg' && era.format === 'png') {
      payload = `<img src="${era.url}" width="48" height="48" alt="${brand.brandName} (${era.years})" />`;
    }

    void navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 1400);
  };

  return (
    <div className="space-y-5">
      {/* Top Info & Honesty Summary */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#12151c] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-4xl">
          <div className="flex items-center gap-2 text-[#F5F7FA] font-bold text-base">
            <History size={17} className="text-[#ED8839] shrink-0" />
            <span>Эволюция логотипов: самый первый → старые → новый</span>
          </div>
          <p className="text-xs sm:text-[13px] text-[#9BA3B2] leading-relaxed">
            <strong className="text-[#E5E9F0] font-mono tabular-nums">
              {LOGO_HISTORY_TIMELINES.length}
            </strong>{' '}
            брендов ·{' '}
            <strong className="text-[#E5E9F0] font-mono tabular-nums">
              {TOTAL_LOGO_HISTORY_ERAS}
            </strong>{' '}
            подтверждённых исторических логотипов (SVG и архивные PNG) · Источник:{' '}
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4A662] hover:underline"
            >
              Wikimedia Commons
            </a>{' '}
            и официальные бренд-файлы. Для каждого из{' '}
            <span className="font-mono tabular-nums text-[#D8DEE9]">
              {ICON_CATALOG.length.toLocaleString('ru-RU')}
            </span>{' '}
            значков каталога статус истории также виден в инспекторе вкладки «Пак иконок» —
            выдуманные «ретро-версии» для UI-глифов и новых брендов без архивов не создаются.
          </p>
        </div>

        {/* Dark / Light Stage Surface Toggle */}
        <div
          className="inline-flex items-center p-0.5 rounded-lg bg-[#0d1016] border border-white/[0.08] self-start lg:self-center shrink-0"
          role="group"
          aria-label="Фон превью истории логотипов"
        >
          <button
            type="button"
            onClick={() => setDarkSurface(true)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              darkSurface ? 'bg-[#232834] text-[#F5F7FA]' : 'text-[#8C94A3] hover:text-[#E5E9F0]'
            }`}
          >
            <Moon size={13} />
            <span>Тёмная</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkSurface(false)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              !darkSurface ? 'bg-[#F0F2F7] text-[#111318]' : 'text-[#8C94A3] hover:text-[#E5E9F0]'
            }`}
          >
            <Sun size={13} />
            <span>Светлая</span>
          </button>
        </div>
      </div>

      {/* Search & Group Filter Row */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B8C] pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по бренду или году: Apple, 1976, Google, OpenAI, VK, МТС, Т-Банк, Firefox, Spotify..."
            aria-label="Поиск в истории логотипов"
            className="w-full h-10 pl-10 pr-9 rounded-xl bg-[#13161d] border border-white/[0.1] focus:border-[#ED8839]/70 focus:outline-none text-sm text-[#F3F5F8] placeholder:text-[#6D7586] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистить поиск"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#8890A0] hover:text-white hover:bg-white/[0.08] cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Quick queries */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-[#6F7787] mr-0.5">Быстрый переход:</span>
          {QUICK_HISTORY_QUERIES.map((term) => {
            const active = query.toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(active ? '' : term)}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#ED8839]/20 text-[#F4A662] border border-[#ED8839]/45'
                    : 'bg-[#14171f] text-[#9BA3B2] hover:text-[#F5F7FA] border border-white/[0.06]'
                }`}
              >
                {term}
              </button>
            );
          })}
        </div>

        {/* Category group buttons */}
        <div
          className="flex items-center gap-1.5 flex-wrap"
          role="tablist"
          aria-label="Группы брендов"
        >
          {GROUPS.map((g) => {
            const active = group === g.id;
            const groupKeys = g.id === 'all' ? null : GROUP_BRAND_KEYS[g.id];
            const count = groupKeys
              ? LOGO_HISTORY_TIMELINES.filter((t) => groupKeys.has(t.brandKey)).length
              : LOGO_HISTORY_TIMELINES.length;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGroup(g.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'bg-[#14171f] text-[#9BA3B2] hover:text-[#F5F7FA] border border-white/[0.07]'
                }`}
              >
                <span>{g.label}</span>
                <span
                  className={`font-mono text-[10.5px] tabular-nums ${
                    active ? 'text-[#111317]/75' : 'text-[#6D7586]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#12151c] py-14 px-6 text-center">
          <div className="text-sm font-semibold text-[#E5E9F0]">
            По запросу «{query}» бренды с подтверждённой историей не найдены
          </div>
          <p className="text-xs text-[#808899] mt-1.5">
            Попробуйте название крупного бренда (Apple, Google, OpenAI, Microsoft, VK, МТС,
            Telegram, Firefox) или год (1976, 1998, 2006).
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((brand) => {
            const primaryIconId = brand.iconIds[0];
            const catalogItem = primaryIconId ? (iconById.get(primaryIconId) ?? null) : null;
            const firstEra = brand.eras[0];
            const lastEra = brand.eras[brand.eras.length - 1];

            return (
              <section
                key={brand.brandKey}
                className="rounded-2xl border border-white/[0.08] bg-[#12151c] p-4 sm:p-5 space-y-4"
              >
                {/* Brand Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <h2 className="text-base font-bold text-[#F5F7FA]">{brand.brandName}</h2>
                    <span className="text-xs text-[#838B9A] font-mono tabular-nums">
                      {firstEra?.years} → {lastEra?.years} · {brand.eras.length} версий
                    </span>
                  </div>
                  {catalogItem && onOpenIconInCatalog && (
                    <button
                      type="button"
                      onClick={() => onOpenIconInCatalog(catalogItem.id)}
                      className="text-xs font-semibold text-[#F4A662] hover:text-[#f8bc83] inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                    >
                      <Sparkles size={13} />
                      <span>Открыть в паке иконок</span>
                    </button>
                  )}
                </div>

                {/* Chronological Era Strip */}
                <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1 studio-scroll">
                  {brand.eras.map((era, idx) => {
                    const isSvg = era.format === 'svg';
                    const svgKey = `${brand.brandKey}:${era.key}:svg`;
                    const jsxKey = `${brand.brandKey}:${era.key}:jsx`;
                    const monoClass = era.isMono
                      ? darkSurface
                        ? 'brightness-0 invert'
                        : 'brightness-0'
                      : '';

                    return (
                      <React.Fragment key={era.key}>
                        <div className="w-[215px] sm:w-[228px] shrink-0 rounded-xl border border-white/[0.07] bg-[#161a23] p-3 flex flex-col justify-between gap-2.5">
                          {/* Unboxed stage + years metadata */}
                          <div className="space-y-0.5">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                              <span className={getStageTextClass(era.stage)}>
                                {getStageLabelRu(era.stage)}
                              </span>
                              <span className="font-mono tabular-nums text-[#E5E9F0]">
                                {era.years}
                              </span>
                            </div>
                            <div
                              className="text-[11.5px] text-[#9AA2B1] truncate"
                              title={era.label}
                            >
                              {era.label}
                            </div>
                          </div>

                          {/* Preview Stage */}
                          <div
                            className={`h-[76px] w-full rounded-lg border flex items-center justify-center px-3 py-2 ${
                              darkSurface
                                ? 'bg-[#0e1117] border-white/[0.06]'
                                : 'bg-[#f4f6fa] border-black/[0.08]'
                            }`}
                          >
                            <img
                              src={era.url}
                              alt={`${brand.brandName} ${era.years} — ${era.label}`}
                              loading="lazy"
                              decoding="async"
                              className={`max-h-[54px] max-w-[164px] w-auto h-auto object-contain select-none ${monoClass}`}
                            />
                          </div>

                          {/* Actions & Source Link */}
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleCopyEra(brand, era, 'svg')}
                                className="flex-1 px-2 py-1.5 rounded-md bg-[#1f2532] hover:bg-[#2a3142] border border-white/[0.08] text-[11px] font-semibold text-[#E5E9F0] inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                title={isSvg ? 'Копировать SVG-код' : 'Копировать HTML <img>'}
                              >
                                {copiedId === svgKey ? (
                                  <Check size={12} className="text-[#76C88C]" />
                                ) : (
                                  <Copy size={12} />
                                )}
                                <span>
                                  {copiedId === svgKey ? 'Готово' : isSvg ? 'SVG' : 'IMG'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleCopyEra(brand, era, 'jsx')}
                                className="flex-1 px-2 py-1.5 rounded-md bg-[#1f2532] hover:bg-[#2a3142] border border-white/[0.08] text-[11px] font-semibold text-[#E5E9F0] inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                title="Копировать JSX"
                              >
                                {copiedId === jsxKey ? (
                                  <Check size={12} className="text-[#76C88C]" />
                                ) : (
                                  <Code2 size={12} />
                                )}
                                <span>{copiedId === jsxKey ? 'Готово' : 'JSX'}</span>
                              </button>
                              {catalogItem && isSvg && onOpenEraInForge && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenEraInForge(catalogItem, `history:${era.key}`)
                                  }
                                  className="px-2 py-1.5 rounded-md bg-[#1c2333] hover:bg-[#273147] border border-[#ED8839]/35 text-[11px] font-semibold text-[#F4A662] inline-flex items-center justify-center cursor-pointer"
                                  title="Открыть эту историческую версию в генераторе 12 стилей"
                                >
                                  <Wand2 size={12} />
                                </button>
                              )}
                            </div>

                            <a
                              href={era.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-1 text-[10.5px] text-[#7D8698] hover:text-[#D8DEE9] transition-colors truncate"
                              title={`Источник: ${era.sourceLabel}`}
                            >
                              <span className="truncate">
                                {era.format.toUpperCase()} ·{' '}
                                {era.sourceLabel.startsWith('Wikimedia')
                                  ? 'Wikimedia Commons'
                                  : era.sourceLabel}
                              </span>
                              <ExternalLink size={10} className="shrink-0" />
                            </a>
                          </div>
                        </div>

                        {idx < brand.eras.length - 1 && (
                          <div
                            className="flex items-center justify-center text-[#565E6E] shrink-0"
                            aria-hidden="true"
                          >
                            <ArrowRight size={15} />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
