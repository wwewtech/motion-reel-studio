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
  LOGO_HISTORY_TIMELINES,
  TOTAL_LOGO_HISTORY_ERAS,
  type BrandLogoTimeline,
  type LogoHistoryEra,
} from '../../library/logoHistoryData';
import { useLocale } from '../../ui/locale';
import { localize } from '../../i18n/localize';
import type { StringKey } from '../../i18n';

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

const GROUPS: { id: HistoryGroupId; labelKey: StringKey }[] = [
  { id: 'all', labelKey: 'icons.historyGroupAll' },
  { id: 'tech', labelKey: 'icons.historyGroupTech' },
  { id: 'google', labelKey: 'icons.historyGroupGoogle' },
  { id: 'social', labelKey: 'icons.historyGroupSocial' },
  { id: 'ru', labelKey: 'icons.historyGroupRu' },
  { id: 'dev', labelKey: 'icons.historyGroupDev' },
];

const QUICK_HISTORY_QUERIES = [
  'Apple',
  'Google',
  'OpenAI',
  'Microsoft',
  'VK',
  'MTS',
  'T-Bank',
  'Instagram',
  'Firefox',
  '1976',
  '1998',
] as const;

function getStageTextClass(stage: LogoHistoryEra['stage']): string {
  if (stage === 'first') return 'text-ink-muted';
  if (stage === 'new') return 'text-ink';
  return 'text-ink-faint';
}

function stageLabelKey(stage: LogoHistoryEra['stage']): StringKey {
  if (stage === 'first') return 'icons.stageFirst';
  if (stage === 'old') return 'icons.stageOld';
  return 'icons.stageNew';
}

export const LogoHistoryView: React.FC<LogoHistoryViewProps> = ({
  onOpenIconInCatalog,
  onOpenEraInForge,
}) => {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<HistoryGroupId>('all');
  const [darkSurface, setDarkSurface] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stageLabel = (stage: LogoHistoryEra['stage']): string => t(stageLabelKey(stage));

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
        localize(locale, timeline.brandName),
        timeline.brandKey,
        ...timeline.eras.map(
          (e) => `${e.years} ${localize(locale, e.label)} ${t(stageLabelKey(e.stage))}`,
        ),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    });
  }, [query, group, locale, t]);

  const handleCopyEra = async (
    brand: BrandLogoTimeline,
    era: LogoHistoryEra,
    mode: 'svg' | 'jsx',
  ) => {
    const key = `${brand.brandKey}:${era.key}:${mode}`;
    let payload = `<img src="${era.url}" width={48} height={48} alt="${localize(locale, brand.brandName)} (${localize(locale, era.years)})" />`;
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
      payload = `<img src="${era.url}" width="48" height="48" alt="${localize(locale, brand.brandName)} (${localize(locale, era.years)})" />`;
    } else if (mode === 'jsx' && era.format === 'svg') {
      payload = `<img src="${era.url}" width="48" height="48" alt="${localize(locale, brand.brandName)} (${localize(locale, era.years)})" />`;
    }

    void navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 1400);
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="min-w-0 max-w-3xl">
          <div className="flex items-center gap-2 text-ink font-semibold text-title">
            <History size={16} className="text-ink-faint shrink-0" />
            <span>{t('icons.historyTitle')}</span>
          </div>
          <p className="text-ui text-ink-muted leading-relaxed mt-1.5">
            {t('icons.historyLead', {
              brands: LOGO_HISTORY_TIMELINES.length.toLocaleString(
                locale === 'en' ? 'en-US' : 'ru-RU',
              ),
              eras: TOTAL_LOGO_HISTORY_ERAS.toLocaleString(locale === 'en' ? 'en-US' : 'ru-RU'),
              icons: ICON_CATALOG.length.toLocaleString(locale === 'en' ? 'en-US' : 'ru-RU'),
            })}{' '}
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-2 decoration-line-strong hover:decoration-ink"
            >
              Wikimedia Commons
            </a>
          </p>
        </div>

        <div
          className="segment self-start lg:self-center shrink-0"
          role="group"
          aria-label={t('icons.historyPreviewBg')}
        >
          <button
            type="button"
            onClick={() => setDarkSurface(true)}
            aria-pressed={darkSurface}
            className="segment__item inline-flex items-center gap-1.5 text-ui px-3 py-2"
          >
            <Moon size={13} />
            <span>{t('icons.dark')}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkSurface(false)}
            aria-pressed={!darkSurface}
            className="segment__item inline-flex items-center gap-1.5 text-ui px-3 py-2"
          >
            <Sun size={13} />
            <span>{t('icons.light')}</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('icons.historySearchPlaceholder')}
            aria-label={t('icons.historySearch')}
            className="w-full h-11 pl-10 pr-10 rounded-sm bg-surface border border-line text-body text-ink placeholder:text-ink-faint transition-colors hover:border-line-strong"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('icons.clearSearch')}
              className="btn btn--icon absolute right-1 top-1/2 -translate-y-1/2"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-x-3 gap-y-1.5 flex-wrap">
          <span className="text-ui text-ink-faint">{t('icons.quickNav')}</span>
          {QUICK_HISTORY_QUERIES.map((term) => {
            const active = query.toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(active ? '' : term)}
                aria-pressed={active}
                className={`text-ui px-2 py-1 rounded-xs transition-colors ${
                  active ? 'bg-raised text-ink' : 'text-ink-faint hover:text-ink'
                }`}
              >
                {term}
              </button>
            );
          })}
        </div>

        <div
          className="segment flex-wrap self-start"
          role="group"
          aria-label={t('icons.historyGroups')}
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
                aria-pressed={active}
                onClick={() => setGroup(g.id)}
                className="segment__item inline-flex items-center gap-1.5 text-ui px-3 py-2"
              >
                <span>{t(g.labelKey)}</span>
                <span className="font-mono tnum text-micro text-ink-faint">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="rounded-lg bg-surface py-14 px-6 text-center">
          <div className="text-body font-semibold text-ink">
            {t('icons.historyEmpty', { query })}
          </div>
          <p className="text-ui text-ink-muted mt-1.5">{t('icons.historyEmptyHint')}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {filtered.map((brand) => {
            const primaryIconId = brand.iconIds[0];
            const catalogItem = primaryIconId ? (iconById.get(primaryIconId) ?? null) : null;
            const firstEra = brand.eras[0];
            const lastEra = brand.eras[brand.eras.length - 1];

            return (
              <section key={brand.brandKey} className="space-y-3">
                {/* Brand header */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <h2 className="text-body font-semibold text-ink">
                      {localize(locale, brand.brandName)}
                    </h2>
                    <span className="text-micro text-ink-faint font-mono tnum">
                      {localize(locale, firstEra?.years ?? '')} →{' '}
                      {localize(locale, lastEra?.years ?? '')} ·{' '}
                      {t('icons.historyVersionCount', { count: brand.eras.length })}
                    </span>
                  </div>
                  {catalogItem && onOpenIconInCatalog && (
                    <button
                      type="button"
                      onClick={() => onOpenIconInCatalog(catalogItem.id)}
                      className="text-ui text-ink-muted hover:text-ink inline-flex items-center gap-1.5 self-start sm:self-auto"
                    >
                      <Sparkles size={13} />
                      <span>{t('icons.openInPack')}</span>
                    </button>
                  )}
                </div>

                {/* Era strip */}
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
                        <div className="w-[215px] sm:w-[228px] shrink-0 rounded-md bg-surface p-3 flex flex-col justify-between gap-2.5">
                          <div className="space-y-0.5">
                            <div className="flex items-center justify-between gap-2 text-micro font-medium">
                              <span className={getStageTextClass(era.stage)}>
                                {stageLabel(era.stage)}
                              </span>
                              <span className="font-mono tnum text-ink">
                                {localize(locale, era.years)}
                              </span>
                            </div>
                            <div
                              className="text-ui text-ink-muted truncate"
                              title={localize(locale, era.label)}
                            >
                              {localize(locale, era.label)}
                            </div>
                          </div>

                          <div
                            className={`h-[76px] w-full rounded-sm flex items-center justify-center px-3 py-2 ${
                              darkSurface ? 'bg-ground' : 'bg-ink'
                            }`}
                          >
                            <img
                              src={era.url}
                              alt={`${localize(locale, brand.brandName)} ${localize(locale, era.years)} — ${localize(locale, era.label)}`}
                              loading="lazy"
                              decoding="async"
                              className={`max-h-[54px] max-w-[164px] w-auto h-auto object-contain select-none ${monoClass}`}
                            />
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleCopyEra(brand, era, 'svg')}
                                className="btn btn--ghost flex-1 h-8 px-2 text-micro"
                                title={isSvg ? t('icons.copySvgCode') : t('icons.copyHtmlImg')}
                              >
                                {copiedId === svgKey ? <Check size={12} /> : <Copy size={12} />}
                                <span>
                                  {copiedId === svgKey ? t('icons.copied') : isSvg ? 'SVG' : 'IMG'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleCopyEra(brand, era, 'jsx')}
                                className="btn btn--ghost flex-1 h-8 px-2 text-micro"
                                title={t('icons.copyJsxShort')}
                              >
                                {copiedId === jsxKey ? <Check size={12} /> : <Code2 size={12} />}
                                <span>{copiedId === jsxKey ? t('icons.copied') : 'JSX'}</span>
                              </button>
                              {catalogItem && isSvg && onOpenEraInForge && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenEraInForge(catalogItem, `history:${era.key}`)
                                  }
                                  className="btn btn--icon h-8 w-8"
                                  title={t('icons.openInForgeTitle')}
                                  aria-label={t('icons.openInForgeAria')}
                                >
                                  <Wand2 size={12} />
                                </button>
                              )}
                            </div>

                            <a
                              href={era.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-1 text-micro text-ink-faint hover:text-ink transition-colors truncate"
                              title={t('icons.source', { source: era.sourceLabel })}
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
                            className="flex items-center justify-center text-ink-faint shrink-0"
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
