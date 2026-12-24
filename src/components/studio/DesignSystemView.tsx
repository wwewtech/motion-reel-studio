import React, { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  History,
  Moon,
  Search,
  Sun,
  Wand2,
  X,
} from 'lucide-react';
import {
  buildIconJsxSnippet,
  buildIconSvgMarkup,
  filterIconCatalog,
  getStaticAssetUrl,
  ICON_CATALOG,
  ICON_CATEGORIES,
  ICONS_WITH_HISTORY_COUNT,
  TOTAL_OFFICIAL_SVG_VARIANTS,
  type CatalogIconItem,
  type CatalogOfficialVariant,
  type IconCategoryId,
} from '../../library/iconCatalog';
import {
  getStageLabelRu,
  LOGO_HISTORY_TIMELINES,
  resolveIconLogoHistory,
  TOTAL_LOGO_HISTORY_ERAS,
  type LogoHistoryEra,
} from '../../library/logoHistoryData';
import { TECH_LEADERS } from '../../library/techLeadersData';
import { CatalogIconRenderer } from './IconRenderer';
import { LogoHistoryView } from './LogoHistoryView';
import { OpenUiView } from './OpenUiView';
import { STANDARD_COMPONENTS, StandardComponentsKit } from './StandardComponentsKit';
import { TechLeadersGallery } from './TechLeadersGallery';
import { VariantForgeView } from './VariantForgeView';

export type LibrarySection = 'icons' | 'history' | 'forge' | 'leaders' | 'components' | 'openui';

interface DesignSystemViewProps {
  initialSection?: LibrarySection;
  /** Controlled section; when omitted the view keeps its own state. */
  section?: LibrarySection;
  onSectionChange?: (section: LibrarySection) => void;
  /** Deep-link target for the Open UI dialog. */
  openUiRef?: string | null;
  onOpenUiRefChange?: (ref: string | null) => void;
}

const QUICK_QUERIES = [
  'OpenAI',
  'Google',
  'Apple',
  'Linux',
  'MiniMax',
  'DeepSeek',
  'Китай',
  'Европа',
  'Telegram',
  'VK',
] as const;

const SIZE_OPTIONS = [24, 32, 44] as const;
const PAGE_SIZE = 120;

const SECTIONS: { id: LibrarySection; label: string; count: number | null }[] = [
  { id: 'icons', label: 'Пак иконок', count: ICON_CATALOG.length },
  { id: 'history', label: 'История логотипов', count: LOGO_HISTORY_TIMELINES.length },
  { id: 'forge', label: 'Генератор вариантов', count: null },
  { id: 'leaders', label: 'Личности IT и ИИ', count: TECH_LEADERS.length },
  { id: 'components', label: 'Компоненты и графика', count: STANDARD_COMPONENTS.length },
  { id: 'openui', label: 'Open UI', count: null },
];

export const DesignSystemView: React.FC<DesignSystemViewProps> = ({
  initialSection = 'icons',
  section: controlledSection,
  onSectionChange,
  openUiRef = null,
  onOpenUiRefChange,
}) => {
  const [ownSection, setOwnSection] = useState<LibrarySection>(initialSection);
  const section = controlledSection ?? ownSection;
  const setSection = (next: LibrarySection) => {
    if (controlledSection === undefined) setOwnSection(next);
    onSectionChange?.(next);
  };
  const [query, setQuery] = useState<string>('');
  const [category, setCategory] = useState<IconCategoryId>('all');
  const [onlyWithHistory, setOnlyWithHistory] = useState<boolean>(false);
  const [darkSurface, setDarkSurface] = useState<boolean>(true);
  const [iconSize, setIconSize] = useState<(typeof SIZE_OPTIONS)[number]>(32);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string>(ICON_CATALOG[0]?.id ?? '');
  const [selectedVariantKey, setSelectedVariantKey] = useState<string | null>(null);
  const [copiedMode, setCopiedMode] = useState<'svg' | 'jsx' | null>(null);

  const [forgeTarget, setForgeTarget] = useState<{
    item: CatalogIconItem;
    variantKey: string | null;
  } | null>(null);

  const filtered = useMemo(
    () => filterIconCatalog(ICON_CATALOG, query, category, onlyWithHistory),
    [query, category, onlyWithHistory],
  );

  const selectedIcon = useMemo<CatalogIconItem | null>(() => {
    const exact = ICON_CATALOG.find((item) => item.id === selectedId);
    if (exact) return exact;
    return filtered[0] ?? ICON_CATALOG[0] ?? null;
  }, [selectedId, filtered]);

  const currentOfficialVariants = useMemo<CatalogOfficialVariant[]>(() => {
    if (!selectedIcon?.officialVariants) return [];
    return selectedIcon.officialVariants.filter((v) => !v.key.startsWith('history:'));
  }, [selectedIcon]);

  const selectedHistoryResolution = useMemo(
    () => (selectedIcon ? resolveIconLogoHistory(selectedIcon) : null),
    [selectedIcon],
  );

  const activeOfficialVariant = useMemo<CatalogOfficialVariant | null>(() => {
    if (!selectedIcon?.officialVariants || selectedIcon.officialVariants.length === 0) {
      return null;
    }
    if (!selectedVariantKey) {
      return currentOfficialVariants[0] ?? null;
    }
    return (
      selectedIcon.officialVariants.find((v) => v.key === selectedVariantKey) ??
      currentOfficialVariants[0] ??
      null
    );
  }, [selectedIcon, selectedVariantKey, currentOfficialVariants]);

  const activeHistoryEra = useMemo<LogoHistoryEra | null>(() => {
    if (
      !activeOfficialVariant?.key.startsWith('history:') ||
      !selectedHistoryResolution?.timeline
    ) {
      return null;
    }
    const eraKey = activeOfficialVariant.key.replace(/^history:/, '');
    return selectedHistoryResolution.timeline.eras.find((e) => e.key === eraKey) ?? null;
  }, [activeOfficialVariant, selectedHistoryResolution]);

  const effectiveLimit =
    query.trim().length > 0 && filtered.length <= 240
      ? filtered.length
      : Math.min(visibleCount, filtered.length);

  const displayedIcons = useMemo(
    () => filtered.slice(0, effectiveLimit),
    [filtered, effectiveLimit],
  );

  const handleSelectIcon = (item: CatalogIconItem, explicitVariantKey?: string | null) => {
    setSelectedId(item.id);
    if (explicitVariantKey !== undefined) {
      setSelectedVariantKey(explicitVariantKey);
      return;
    }
    const firstNonHistory = item.officialVariants?.find((v) => !v.key.startsWith('history:'));
    setSelectedVariantKey(firstNonHistory?.key ?? null);
  };

  const handleOpenIconFromHistory = (iconId: string, eraKey?: string) => {
    const target = ICON_CATALOG.find((i) => i.id === iconId);
    if (!target) return;
    setSection('icons');
    setQuery(target.title);
    setCategory('all');
    setOnlyWithHistory(false);
    handleSelectIcon(target, eraKey ? `history:${eraKey}` : undefined);
  };

  const handleSelectCategory = (nextCat: IconCategoryId) => {
    setCategory(nextCat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setVisibleCount(PAGE_SIZE);
  };

  const handleOpenInForge = (item: CatalogIconItem, variantKey: string | null) => {
    setForgeTarget({ item, variantKey });
    setSection('forge');
  };

  const activeVariantIsPng = Boolean(activeOfficialVariant?.url.toLowerCase().endsWith('.png'));

  const buildSvgPayload = async (): Promise<string> => {
    if (!selectedIcon) return '';
    let payload = buildIconSvgMarkup(selectedIcon, iconSize, darkSurface, activeOfficialVariant);
    const staticUrl = getStaticAssetUrl(selectedIcon, false, activeOfficialVariant);
    if (staticUrl && !staticUrl.toLowerCase().endsWith('.png')) {
      try {
        const res = await fetch(staticUrl);
        if (res.ok) {
          payload = await res.text();
        }
      } catch {
        // Fallback to sync markup
      }
    }
    return payload;
  };

  const handleCopy = async (mode: 'svg' | 'jsx') => {
    if (!selectedIcon) return;
    const payload =
      mode === 'svg'
        ? await buildSvgPayload()
        : buildIconJsxSnippet(selectedIcon, iconSize, activeOfficialVariant);

    void navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedMode(mode);
    window.setTimeout(() => {
      setCopiedMode((prev) => (prev === mode ? null : prev));
    }, 1500);
  };

  const handleDownload = async () => {
    if (!selectedIcon) return;
    const staticUrl = getStaticAssetUrl(selectedIcon, false, activeOfficialVariant);

    if (activeVariantIsPng && staticUrl) {
      const link = document.createElement('a');
      link.href = staticUrl;
      link.download = `${selectedIcon.slug}.png`;
      link.click();
      return;
    }

    const payload = await buildSvgPayload();
    if (!payload) return;
    const blob = new Blob([payload], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedIcon.slug}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const copySvgLabel =
    copiedMode === 'svg'
      ? activeVariantIsPng
        ? 'IMG скопирован'
        : 'SVG скопирован'
      : activeVariantIsPng
        ? 'Копировать IMG'
        : selectedIcon && selectedIcon.source === 'studio' && !activeOfficialVariant
          ? 'Копировать TSX'
          : 'Копировать SVG';

  return (
    <div className="h-full flex flex-col min-h-0 bg-ground">
      {/* View header — title, real counts, segmented switcher, quiet copy/download row */}
      <header className="shrink-0 border-b border-line bg-ground">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-5 pb-4">
          <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-x-6 gap-y-4">
            <div className="min-w-0">
              <h1 className="text-title font-semibold text-ink">Дизайн-система и пак иконок</h1>
              <p className="text-ui text-ink-muted mt-1.5">
                <span className="font-mono tnum text-ink">
                  {ICON_CATALOG.length.toLocaleString('ru-RU')}
                </span>{' '}
                брендов и иконок ·{' '}
                <span className="font-mono tnum text-ink">
                  {TOTAL_OFFICIAL_SVG_VARIANTS.toLocaleString('ru-RU')}
                </span>{' '}
                официальных вариантов ·{' '}
                <span className="font-mono tnum text-ink">{LOGO_HISTORY_TIMELINES.length}</span>{' '}
                историй эволюции (
                <span className="font-mono tnum text-ink">{TOTAL_LOGO_HISTORY_ERAS}</span> эпох) ·{' '}
                <span className="font-mono tnum text-ink">{TECH_LEADERS.length}</span> портретов
                IT/ИИ ·{' '}
                <span className="font-mono tnum text-ink">{STANDARD_COMPONENTS.length}</span>{' '}
                Motion-компонентов
              </p>
            </div>

            <div
              className="segment self-start shrink-0 flex-wrap"
              role="group"
              aria-label="Раздел библиотеки"
            >
              {SECTIONS.map((item) => {
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSection(item.id)}
                    className={`segment__item inline-flex items-center gap-1.5 font-sans text-ui px-3 py-2 ${
                      active ? 'text-ink' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.count !== null && (
                      <span className="font-mono tnum text-micro text-ink-faint">
                        {item.count.toLocaleString('ru-RU')}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {section === 'icons' && selectedIcon && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-ui text-ink-muted mr-1">
                Выбрано: <span className="text-ink">{selectedIcon.title}</span>
              </span>
              <button
                type="button"
                onClick={() => void handleCopy('svg')}
                className="btn btn--primary"
                aria-label="Скопировать SVG выбранной иконки"
              >
                {copiedMode === 'svg' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copySvgLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopy('jsx')}
                className="btn btn--ghost"
                aria-label="Скопировать JSX выбранной иконки"
              >
                {copiedMode === 'jsx' ? <Check size={14} /> : <Code2 size={14} />}
                <span>{copiedMode === 'jsx' ? 'JSX скопирован' : 'Копировать JSX'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDownload()}
                className="btn btn--ghost"
                aria-label="Скачать файл выбранной иконки"
              >
                <Download size={14} />
                <span>{activeVariantIsPng ? 'Скачать IMG' : 'Скачать SVG'}</span>
              </button>
              {!activeVariantIsPng && (
                <button
                  type="button"
                  onClick={() =>
                    handleOpenInForge(selectedIcon, activeOfficialVariant?.key ?? null)
                  }
                  className="btn btn--ghost"
                >
                  <Wand2 size={14} />
                  <span>12 вариантов</span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Scrollable workspace body */}
      <div className="flex-1 min-h-0 overflow-y-auto studio-scroll">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5">
          {section === 'components' ? (
            <StandardComponentsKit />
          ) : section === 'openui' ? (
            <OpenUiView initialRef={openUiRef} onRefChange={(ref) => onOpenUiRefChange?.(ref)} />
          ) : section === 'history' ? (
            <LogoHistoryView
              onOpenIconInCatalog={handleOpenIconFromHistory}
              onOpenEraInForge={(item, variantKey) => handleOpenInForge(item, variantKey)}
            />
          ) : section === 'leaders' ? (
            <TechLeadersGallery />
          ) : section === 'forge' ? (
            <VariantForgeView
              key={`${forgeTarget?.item.id ?? selectedIcon?.id ?? ''}:${forgeTarget?.variantKey ?? activeOfficialVariant?.key ?? ''}`}
              initialItem={forgeTarget?.item ?? selectedIcon}
              initialVariantKey={forgeTarget?.variantKey ?? activeOfficialVariant?.key ?? null}
            />
          ) : (
            <div className="space-y-5">
              {/* Search + preview surface + size */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                <div className="relative flex-1 min-w-0">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder={`Поиск по ${ICON_CATALOG.length.toLocaleString('ru-RU')} иконкам: MiniMax Code, DeepSeek Harness, Orca Dev, Zed, Ghostty, VK, Telegram...`}
                    aria-label="Поиск иконок"
                    className="w-full h-11 pl-10 pr-10 rounded-sm bg-surface border border-line text-body text-ink placeholder:text-ink-faint transition-colors hover:border-line-strong"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Очистить поиск"
                      className="btn btn--icon absolute right-1 top-1/2 -translate-y-1/2"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <div className="segment" role="group" aria-label="Фон превью иконок">
                    <button
                      type="button"
                      onClick={() => setDarkSurface(true)}
                      aria-pressed={darkSurface}
                      className="segment__item inline-flex items-center gap-1.5 font-sans text-ui px-3 py-2"
                    >
                      <Moon size={13} />
                      <span>Тёмная</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDarkSurface(false)}
                      aria-pressed={!darkSurface}
                      className="segment__item inline-flex items-center gap-1.5 font-sans text-ui px-3 py-2"
                    >
                      <Sun size={13} />
                      <span>Светлая</span>
                    </button>
                  </div>

                  <div className="segment" role="group" aria-label="Размер иконок">
                    {SIZE_OPTIONS.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setIconSize(sz)}
                        aria-pressed={iconSize === sz}
                        className="segment__item font-mono tnum text-ui px-3 py-2"
                      >
                        {sz}px
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick search shortcuts */}
              <div className="flex items-center gap-x-3 gap-y-1.5 flex-wrap">
                <span className="text-ui text-ink-faint">Быстрый поиск</span>
                {QUICK_QUERIES.map((term) => {
                  const active = query.toLowerCase() === term.toLowerCase();
                  return (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleSearchChange(active ? '' : term)}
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

              {/* Category filters */}
              <div className="flex items-center gap-x-1 gap-y-1.5 flex-wrap">
                {ICON_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 text-ui px-2 py-1.5 rounded-sm transition-colors ${
                        active
                          ? 'bg-raised text-ink'
                          : 'text-ink-faint hover:text-ink hover:bg-surface'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="font-mono tnum text-micro text-ink-faint">{cat.count}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setOnlyWithHistory((prev) => !prev);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  aria-pressed={onlyWithHistory}
                  className={`inline-flex items-center gap-1.5 text-ui px-2 py-1.5 rounded-sm transition-colors ${
                    onlyWithHistory
                      ? 'bg-raised text-ink'
                      : 'text-ink-faint hover:text-ink hover:bg-surface'
                  }`}
                >
                  <History size={13} />
                  <span>С историей логотипа</span>
                  <span className="font-mono tnum text-micro text-ink-faint">
                    {ICONS_WITH_HISTORY_COUNT}
                  </span>
                </button>
              </div>

              {/* Count summary */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-ui text-ink-muted">
                  Показано <span className="font-mono tnum text-ink">{displayedIcons.length}</span>{' '}
                  из <span className="font-mono tnum text-ink">{filtered.length}</span> иконок ·{' '}
                  нажмите на иконку, чтобы открыть историю логотипа, официальные варианты или
                  сгенерировать 12 стилей
                </p>
                {(query || category !== 'all' || onlyWithHistory) && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                      setOnlyWithHistory(false);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="text-ui text-ink-muted hover:text-ink transition-colors"
                  >
                    Сбросить фильтры
                  </button>
                )}
              </div>

              {/* Icon grid */}
              {displayedIcons.length === 0 ? (
                <div className="rounded-lg bg-surface px-6 py-14 text-center">
                  <p className="text-body text-ink">По запросу «{query}» ничего не найдено</p>
                  <p className="text-ui text-ink-muted mt-1.5">
                    Попробуйте название инструмента (Apple, Google, OpenAI, VK, МТС, MiniMax,
                    DeepSeek, Telegram) или сбросьте фильтр.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2">
                    {displayedIcons.map((item) => {
                      const isSelected = selectedIcon?.id === item.id;
                      const variantCount = item.officialVariants?.length ?? 0;
                      const historyCount = item.logoHistory?.eras.length ?? 0;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectIcon(item)}
                          aria-pressed={isSelected}
                          title={`${item.title} (${item.sourceLabel ?? item.source})${
                            variantCount > 1 ? ` · ${variantCount} официальных варианта` : ''
                          }${historyCount > 0 ? ` · История: ${historyCount} эпох` : ''}`}
                          className={`group relative rounded-md p-2.5 flex flex-col items-center justify-between gap-2 transition-colors ${
                            darkSurface
                              ? isSelected
                                ? 'bg-raised'
                                : 'bg-surface hover:bg-raised'
                              : isSelected
                                ? 'bg-white'
                                : 'bg-ink hover:bg-white'
                          }`}
                        >
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-accent"
                            />
                          )}
                          {historyCount > 0 && (
                            <span
                              className={`absolute top-1.5 left-1.5 font-mono tnum text-micro px-1 rounded-xs ${
                                darkSurface ? 'bg-raised text-ink-muted' : 'bg-white text-ink-muted'
                              }`}
                            >
                              {historyCount} эп.
                            </span>
                          )}
                          {variantCount > 1 && (
                            <span
                              className={`absolute top-1.5 right-1.5 font-mono tnum text-micro px-1 rounded-xs ${
                                darkSurface ? 'bg-raised text-ink-muted' : 'bg-white text-ink-muted'
                              }`}
                            >
                              ×{variantCount}
                            </span>
                          )}
                          <div className="h-[52px] w-full flex items-center justify-center px-1">
                            <CatalogIconRenderer
                              item={item}
                              size={iconSize}
                              darkSurface={darkSurface}
                            />
                          </div>
                          <span
                            className={`w-full text-center text-micro truncate ${
                              darkSurface
                                ? isSelected
                                  ? 'text-ink'
                                  : 'text-ink-muted group-hover:text-ink'
                                : isSelected
                                  ? 'text-ground'
                                  : 'text-ground/70 group-hover:text-ground'
                            }`}
                          >
                            {item.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Pagination */}
                  {effectiveLimit < filtered.length && (
                    <div className="flex items-center justify-center gap-3 pt-4 pb-2">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="btn btn--ghost"
                      >
                        Показать ещё {Math.min(PAGE_SIZE, filtered.length - effectiveLimit)}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filtered.length)}
                        className="btn btn--ghost"
                      >
                        Показать все ({filtered.length})
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Selected icon inspector */}
      {section === 'icons' && selectedIcon && (
        <div className="shrink-0 border-t border-line bg-surface">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-3 space-y-3">
            {selectedHistoryResolution && (
              <div className="pb-3 border-b border-line">
                {selectedHistoryResolution.status === 'multi-era' &&
                selectedHistoryResolution.timeline ? (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-ui text-ink-muted inline-flex items-center gap-1.5 shrink-0">
                      <History size={13} />
                      <span>
                        История логотипа ({selectedHistoryResolution.timeline.eras.length})
                      </span>
                    </span>
                    {selectedHistoryResolution.timeline.eras.map((era) => {
                      const eraVariantKey = `history:${era.key}`;
                      const active = activeOfficialVariant?.key === eraVariantKey;
                      return (
                        <button
                          key={era.key}
                          type="button"
                          onClick={() => setSelectedVariantKey(eraVariantKey)}
                          aria-pressed={active}
                          title={`${getStageLabelRu(era.stage)} · ${era.years} — ${era.label} (${era.sourceLabel})`}
                          className={`inline-flex items-center gap-1.5 text-ui px-2 py-1 rounded-sm transition-colors ${
                            active
                              ? 'bg-raised text-ink'
                              : 'text-ink-muted hover:text-ink hover:bg-ground'
                          }`}
                        >
                          <img
                            src={era.url}
                            alt=""
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 object-contain shrink-0 ${
                              era.isMono ? 'brightness-0 invert' : ''
                            }`}
                          />
                          <span className="text-ink-faint">{getStageLabelRu(era.stage)}</span>
                          <span className="font-mono tnum">{era.years}</span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                            />
                          )}
                        </button>
                      );
                    })}
                    {activeHistoryEra && (
                      <a
                        href={activeHistoryEra.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ui text-ink-faint hover:text-ink inline-flex items-center gap-1 ml-auto"
                      >
                        <span>
                          Источник:{' '}
                          {activeHistoryEra.sourceLabel.startsWith('Wikimedia')
                            ? 'Wikimedia Commons'
                            : activeHistoryEra.sourceLabel}
                        </span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <p className="text-ui text-ink-muted">
                      <span className="text-ink">История логотипа:</span>{' '}
                      {selectedHistoryResolution.reason}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSection('history')}
                      className="text-ui text-ink-muted hover:text-ink transition-colors"
                    >
                      Все {LOGO_HISTORY_TIMELINES.length} брендов с историей →
                    </button>
                  </div>
                )}
              </div>
            )}

            {currentOfficialVariants.length > 1 && (
              <div className="flex items-center gap-1.5 flex-wrap pb-3 border-b border-line">
                <span className="text-ui text-ink-muted mr-1">
                  Официальные варианты ({currentOfficialVariants.length})
                </span>
                {currentOfficialVariants.map((v) => {
                  const active = activeOfficialVariant?.key === v.key;
                  return (
                    <button
                      key={v.key}
                      type="button"
                      onClick={() => setSelectedVariantKey(v.key)}
                      aria-pressed={active}
                      className={`text-ui px-2 py-1 rounded-sm transition-colors ${
                        active
                          ? 'bg-raised text-ink'
                          : 'text-ink-muted hover:text-ink hover:bg-ground'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <div
                    className="h-11 min-w-11 px-2 rounded-sm bg-raised flex items-center justify-center"
                    title="Превью на тёмном фоне"
                  >
                    <CatalogIconRenderer
                      item={selectedIcon}
                      size={26}
                      darkSurface={true}
                      variant={activeOfficialVariant}
                      allowWideWordmark={true}
                    />
                  </div>
                  <div
                    className="h-11 min-w-11 px-2 rounded-sm bg-ink flex items-center justify-center"
                    title="Превью на светлом фоне"
                  >
                    <CatalogIconRenderer
                      item={selectedIcon}
                      size={26}
                      darkSurface={false}
                      variant={activeOfficialVariant}
                      allowWideWordmark={true}
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-body font-semibold text-ink truncate">
                      {selectedIcon.title}
                    </span>
                    {activeHistoryEra && (
                      <span className="text-ui text-ink-muted">
                        {activeHistoryEra.years} · {activeHistoryEra.label}
                      </span>
                    )}
                    <span className="text-ui text-ink-faint">
                      {activeHistoryEra
                        ? activeHistoryEra.sourceLabel
                        : (selectedIcon.sourceLabel ?? selectedIcon.source)}
                    </span>
                    {!activeHistoryEra && selectedIcon.hex && (
                      <span className="inline-flex items-center gap-1.5 font-mono tnum text-ui text-ink-muted">
                        <span
                          className="w-2.5 h-2.5 rounded-xs inline-block border border-line-strong"
                          style={{ backgroundColor: `#${selectedIcon.hex}` }}
                        />
                        #{selectedIcon.hex}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-micro text-ink-faint truncate mt-0.5">
                    {activeOfficialVariant
                      ? activeOfficialVariant.url
                      : `${selectedIcon.jsxImport} · ${selectedIcon.jsxUsage}`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
