import React, { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  History,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  Users,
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
import { STANDARD_COMPONENTS, StandardComponentsKit } from './StandardComponentsKit';
import { TechLeadersGallery } from './TechLeadersGallery';
import { VariantForgeView } from './VariantForgeView';

export type LibrarySection = 'icons' | 'history' | 'forge' | 'leaders' | 'components';

interface DesignSystemViewProps {
  initialSection?: LibrarySection;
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

export const DesignSystemView: React.FC<DesignSystemViewProps> = ({ initialSection = 'icons' }) => {
  const [section, setSection] = useState<LibrarySection>(initialSection);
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

  const handleCopy = async (mode: 'svg' | 'jsx') => {
    if (!selectedIcon) return;
    let payload =
      mode === 'svg'
        ? buildIconSvgMarkup(selectedIcon, iconSize, darkSurface, activeOfficialVariant)
        : buildIconJsxSnippet(selectedIcon, iconSize, activeOfficialVariant);

    const staticUrl = getStaticAssetUrl(selectedIcon, false, activeOfficialVariant);
    if (mode === 'svg' && staticUrl && !staticUrl.toLowerCase().endsWith('.png')) {
      try {
        const res = await fetch(staticUrl);
        if (res.ok) {
          payload = await res.text();
        }
      } catch {
        // Fallback to sync markup
      }
    }

    void navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedMode(mode);
    window.setTimeout(() => {
      setCopiedMode((prev) => (prev === mode ? null : prev));
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col min-h-0 bg-[#0c0d10]">
      {/* Scrollable workspace body */}
      <div className="flex-1 min-h-0 overflow-y-auto studio-scroll">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-6 pb-8">
          {/* Top Design System Header */}
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
            <div>
              <h1 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#F5F7FA]">
                Дизайн-система и пак иконок
              </h1>
              <p className="text-xs sm:text-[13px] text-[#8E95A3] mt-1.5">
                {ICON_CATALOG.length.toLocaleString('ru-RU')} брендов и иконок ·{' '}
                {TOTAL_OFFICIAL_SVG_VARIANTS.toLocaleString('ru-RU')} официальных вариантов ·{' '}
                {LOGO_HISTORY_TIMELINES.length} историй эволюции ({TOTAL_LOGO_HISTORY_ERAS} эпох) ·{' '}
                {TECH_LEADERS.length} портретов IT/ИИ · {STANDARD_COMPONENTS.length}{' '}
                Motion-компонентов
              </p>
            </div>

            {/* Section Switcher */}
            <div
              className="inline-flex items-center p-1 rounded-xl bg-[#13161d] border border-white/[0.08] self-start xl:self-auto shrink-0 flex-wrap gap-0.5"
              role="tablist"
              aria-label="Разделы библиотеки"
            >
              <button
                type="button"
                role="tab"
                aria-selected={section === 'icons'}
                onClick={() => setSection('icons')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  section === 'icons'
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'text-[#9BA3B2] hover:text-[#F5F7FA]'
                }`}
              >
                <Sparkles size={14} />
                <span>Пак иконок ({ICON_CATALOG.length.toLocaleString('ru-RU')})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={section === 'history'}
                onClick={() => setSection('history')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  section === 'history'
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'text-[#9BA3B2] hover:text-[#F5F7FA]'
                }`}
              >
                <History size={14} />
                <span>История логотипов ({LOGO_HISTORY_TIMELINES.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={section === 'forge'}
                onClick={() => setSection('forge')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  section === 'forge'
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'text-[#9BA3B2] hover:text-[#F5F7FA]'
                }`}
              >
                <Wand2 size={14} />
                <span>Генератор вариантов</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={section === 'leaders'}
                onClick={() => setSection('leaders')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  section === 'leaders'
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'text-[#9BA3B2] hover:text-[#F5F7FA]'
                }`}
              >
                <Users size={14} />
                <span>Личности IT и ИИ ({TECH_LEADERS.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={section === 'components'}
                onClick={() => setSection('components')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  section === 'components'
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'text-[#9BA3B2] hover:text-[#F5F7FA]'
                }`}
              >
                <Layers size={14} />
                <span>Компоненты и графика ({STANDARD_COMPONENTS.length})</span>
              </button>
            </div>
          </div>

          {section === 'components' ? (
            <div className="pt-6">
              <StandardComponentsKit />
            </div>
          ) : section === 'history' ? (
            <div className="pt-5">
              <LogoHistoryView
                onOpenIconInCatalog={handleOpenIconFromHistory}
                onOpenEraInForge={(item, variantKey) => handleOpenInForge(item, variantKey)}
              />
            </div>
          ) : section === 'leaders' ? (
            <div className="pt-5">
              <TechLeadersGallery />
            </div>
          ) : section === 'forge' ? (
            <div className="pt-5">
              <VariantForgeView
                initialItem={forgeTarget?.item ?? selectedIcon}
                initialVariantKey={forgeTarget?.variantKey ?? activeOfficialVariant?.key ?? null}
              />
            </div>
          ) : (
            <div className="pt-5 space-y-4">
              {/* Search + Surface + Size Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                <div className="relative flex-1 min-w-0">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B8C] pointer-events-none"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder={`Поиск по ${ICON_CATALOG.length.toLocaleString('ru-RU')} иконкам: MiniMax Code, DeepSeek Harness, Orca Dev, Zed, Ghostty, VK, Telegram...`}
                    aria-label="Поиск иконок"
                    className="w-full h-10 pl-10 pr-9 rounded-xl bg-[#13161d] border border-white/[0.1] focus:border-[#ED8839]/70 focus:outline-none text-sm text-[#F3F5F8] placeholder:text-[#6D7586] transition-colors"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      aria-label="Очистить поиск"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#8890A0] hover:text-white hover:bg-white/[0.08] cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Surface & Size toggles */}
                <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                  <div
                    className="inline-flex items-center p-0.5 rounded-lg bg-[#13161d] border border-white/[0.08]"
                    role="group"
                    aria-label="Фон превью иконок"
                  >
                    <button
                      type="button"
                      onClick={() => setDarkSurface(true)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        darkSurface
                          ? 'bg-[#232834] text-[#F5F7FA]'
                          : 'text-[#8C94A3] hover:text-[#E5E9F0]'
                      }`}
                    >
                      <Moon size={13} />
                      <span>Тёмная</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDarkSurface(false)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        !darkSurface
                          ? 'bg-[#F0F2F7] text-[#111318]'
                          : 'text-[#8C94A3] hover:text-[#E5E9F0]'
                      }`}
                    >
                      <Sun size={13} />
                      <span>Светлая</span>
                    </button>
                  </div>

                  <div
                    className="inline-flex items-center p-0.5 rounded-lg bg-[#13161d] border border-white/[0.08]"
                    role="group"
                    aria-label="Размер иконок"
                  >
                    {SIZE_OPTIONS.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setIconSize(sz)}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                          iconSize === sz
                            ? 'bg-[#232834] text-[#F5F7FA] font-semibold'
                            : 'text-[#8C94A3] hover:text-[#E5E9F0]'
                        }`}
                      >
                        {sz}px
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick search shortcuts */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-[#6F7787] mr-0.5">Быстрый поиск:</span>
                {QUICK_QUERIES.map((term) => {
                  const active = query.toLowerCase() === term.toLowerCase();
                  return (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleSearchChange(active ? '' : term)}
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

              {/* Category Filter Tabs */}
              <div
                className="flex items-center gap-1.5 flex-wrap pt-1"
                role="tablist"
                aria-label="Категории иконок"
              >
                {ICON_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                        active
                          ? 'bg-[#ED8839] text-[#111317]'
                          : 'bg-[#14171f] text-[#9BA3B2] hover:text-[#F5F7FA] border border-white/[0.07]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`font-mono text-[10.5px] tabular-nums ${
                          active ? 'text-[#111317]/75' : 'text-[#6D7586]'
                        }`}
                      >
                        {cat.count}
                      </span>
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    onlyWithHistory
                      ? 'bg-[#ED8839]/20 text-[#F4A662] border border-[#ED8839]/55'
                      : 'bg-[#14171f] text-[#9BA3B2] hover:text-[#F5F7FA] border border-white/[0.07]'
                  }`}
                >
                  <History size={13} />
                  <span>С историей логотипа</span>
                  <span className="font-mono text-[10.5px] tabular-nums opacity-80">
                    {ICONS_WITH_HISTORY_COUNT}
                  </span>
                </button>
              </div>

              {/* Count summary row */}
              <div className="flex items-center justify-between text-xs text-[#7E8798] pt-1">
                <span>
                  Показано{' '}
                  <strong className="text-[#D8DEE9] font-mono tabular-nums">
                    {displayedIcons.length}
                  </strong>{' '}
                  из{' '}
                  <strong className="text-[#D8DEE9] font-mono tabular-nums">
                    {filtered.length}
                  </strong>{' '}
                  иконок · нажмите на любую иконку, чтобы увидеть историю логотипа, переключить
                  официальные варианты или сгенерировать 12 стилей
                </span>
                {(query || category !== 'all' || onlyWithHistory) && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                      setOnlyWithHistory(false);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="text-[#ED8839] hover:text-[#f5a05a] font-medium cursor-pointer shrink-0 ml-3"
                  >
                    Сбросить фильтры
                  </button>
                )}
              </div>

              {/* Icon Grid */}
              {displayedIcons.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.08] bg-[#12151c] py-16 px-6 text-center">
                  <div className="text-sm font-semibold text-[#E5E9F0]">
                    По запросу «{query}» ничего не найдено
                  </div>
                  <p className="text-xs text-[#808899] mt-1.5">
                    Попробуйте название инструмента (Apple, Google, OpenAI, VK, МТС, MiniMax,
                    DeepSeek, Telegram) или сбросьте фильтр.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2.5">
                    {displayedIcons.map((item) => {
                      const isSelected = selectedIcon?.id === item.id;
                      const variantCount = item.officialVariants?.length ?? 0;
                      const historyCount = item.logoHistory?.eras.length ?? 0;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectIcon(item)}
                          title={`${item.title} (${item.sourceLabel ?? item.source})${
                            variantCount > 1 ? ` · ${variantCount} официальных варианта` : ''
                          }${historyCount > 0 ? ` · История: ${historyCount} эпох` : ''}`}
                          className={`group relative rounded-xl p-2.5 flex flex-col items-center justify-between gap-2 transition-all cursor-pointer border ${
                            darkSurface
                              ? isSelected
                                ? 'bg-[#1c212c] border-[#ED8839] ring-1 ring-[#ED8839]/40'
                                : 'bg-[#13161d] border-white/[0.07] hover:border-white/[0.2] hover:bg-[#191d27]'
                              : isSelected
                                ? 'bg-[#ffffff] border-[#ED8839] ring-2 ring-[#ED8839]/35'
                                : 'bg-[#f1f3f7] border-black/[0.08] hover:border-black/[0.22] hover:bg-[#ffffff]'
                          }`}
                        >
                          {historyCount > 0 && (
                            <span
                              className={`absolute top-1.5 left-1.5 font-mono text-[9.5px] font-bold px-1 rounded ${
                                darkSurface
                                  ? 'bg-[#ED8839]/18 text-[#F4A662]'
                                  : 'bg-[#ED8839]/15 text-[#A84D0E]'
                              }`}
                            >
                              {historyCount} эп.
                            </span>
                          )}
                          {variantCount > 1 && (
                            <span
                              className={`absolute top-1.5 right-1.5 font-mono text-[9.5px] font-bold px-1 rounded ${
                                darkSurface
                                  ? 'bg-white/[0.07] text-[#9BA3B2]'
                                  : 'bg-black/[0.07] text-[#4B5260]'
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
                            className={`w-full text-center text-[11px] font-medium truncate ${
                              darkSurface
                                ? isSelected
                                  ? 'text-[#F5F7FA]'
                                  : 'text-[#9AA2B1] group-hover:text-[#E5E9F0]'
                                : isSelected
                                  ? 'text-[#111318]'
                                  : 'text-[#4B5260] group-hover:text-[#111318]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Pagination Footer */}
                  {effectiveLimit < filtered.length && (
                    <div className="flex items-center justify-center gap-3 pt-4 pb-2">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="px-4 py-2 rounded-lg bg-[#191d26] hover:bg-[#232936] border border-white/[0.1] text-xs font-semibold text-[#F3F5F8] transition-colors cursor-pointer"
                      >
                        Показать ещё {Math.min(PAGE_SIZE, filtered.length - effectiveLimit)}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filtered.length)}
                        className="px-4 py-2 rounded-lg bg-transparent hover:bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-[#9BA3B2] hover:text-[#F5F7FA] transition-colors cursor-pointer"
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

      {/* Bottom Sticky Selected Icon Inspector (Icons Section Only) */}
      {section === 'icons' && selectedIcon && (
        <div className="shrink-0 border-t border-white/[0.1] bg-[#101218]/95 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-3 space-y-2.5">
            {/* Universal Logo History Row (Active for EVERY icon in catalog) */}
            {selectedHistoryResolution && (
              <div className="pb-2 border-b border-white/[0.07]">
                {selectedHistoryResolution.status === 'multi-era' &&
                selectedHistoryResolution.timeline ? (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-semibold text-[#F4A662] inline-flex items-center gap-1 shrink-0 mr-0.5">
                      <History size={12} />
                      <span>
                        История логотипа ({selectedHistoryResolution.timeline.eras.length}):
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
                          title={`${getStageLabelRu(era.stage)} · ${era.years} — ${era.label} (${era.sourceLabel})`}
                          className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                            active
                              ? 'bg-[#ED8839] text-[#111317]'
                              : 'bg-[#191d27] text-[#C5CCD8] hover:text-white border border-white/[0.08]'
                          }`}
                        >
                          <img
                            src={era.url}
                            alt=""
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 object-contain shrink-0 ${
                              era.isMono ? (active ? 'brightness-0' : 'brightness-0 invert') : ''
                            }`}
                          />
                          <span className="opacity-80">{getStageLabelRu(era.stage)}</span>
                          <span className="font-mono tabular-nums">{era.years}</span>
                        </button>
                      );
                    })}
                    {activeHistoryEra && (
                      <a
                        href={activeHistoryEra.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#8E98AA] hover:text-[#F5F7FA] inline-flex items-center gap-1 ml-auto"
                      >
                        <span>
                          Источник:{' '}
                          {activeHistoryEra.sourceLabel.startsWith('Wikimedia')
                            ? 'Wikimedia Commons'
                            : activeHistoryEra.sourceLabel}
                        </span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 flex-wrap text-[11px] text-[#8E95A3]">
                    <span>
                      <strong className="text-[#C7CFDD] font-semibold">История логотипа:</strong>{' '}
                      {selectedHistoryResolution.reason}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSection('history')}
                      className="text-[#F4A662] hover:text-[#f8bc83] font-semibold cursor-pointer shrink-0"
                    >
                      Все {LOGO_HISTORY_TIMELINES.length} брендов с историей →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Official Variants Strip (current non-historical SVGs) */}
            {currentOfficialVariants.length > 1 && (
              <div className="flex items-center gap-1.5 flex-wrap pb-2 border-b border-white/[0.07]">
                <span className="text-[11px] font-semibold text-[#8E95A3] mr-1">
                  Официальные варианты ({currentOfficialVariants.length}):
                </span>
                {currentOfficialVariants.map((v) => {
                  const active = activeOfficialVariant?.key === v.key;
                  return (
                    <button
                      key={v.key}
                      type="button"
                      onClick={() => setSelectedVariantKey(v.key)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#ED8839] text-[#111317]'
                          : 'bg-[#191d27] text-[#AEB6C4] hover:text-white border border-white/[0.08]'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Dual Dark/Light Contrast Preview + Metadata */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <div
                    className="h-11 min-w-11 px-2 rounded-lg bg-[#181c24] border border-white/[0.1] flex items-center justify-center"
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
                    className="h-11 min-w-11 px-2 rounded-lg bg-[#f3f5f8] border border-black/[0.1] flex items-center justify-center"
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
                    <span className="text-sm font-bold text-[#F5F7FA] truncate">
                      {selectedIcon.title}
                    </span>
                    {activeHistoryEra && (
                      <span className="text-xs font-medium text-[#F4A662]">
                        {activeHistoryEra.years} · {activeHistoryEra.label}
                      </span>
                    )}
                    <span className="text-xs text-[#838B9A]">
                      {activeHistoryEra
                        ? activeHistoryEra.sourceLabel
                        : (selectedIcon.sourceLabel ?? selectedIcon.source)}
                    </span>
                    {!activeHistoryEra && selectedIcon.hex && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#AEB6C4]">
                        <span
                          className="w-2.5 h-2.5 rounded-xs border border-white/20 inline-block"
                          style={{ backgroundColor: `#${selectedIcon.hex}` }}
                        />
                        #{selectedIcon.hex}
                      </span>
                    )}
                  </div>
                  <div className="text-[11.5px] font-mono text-[#737B8C] truncate mt-0.5">
                    {activeOfficialVariant
                      ? activeOfficialVariant.url
                      : `${selectedIcon.jsxImport} · ${selectedIcon.jsxUsage}`}
                  </div>
                </div>
              </div>

              {/* Copy SVG, Copy JSX & Open 12 Variants Forge */}
              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                {!activeVariantIsPng && (
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenInForge(selectedIcon, activeOfficialVariant?.key ?? null)
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#1c2333] hover:bg-[#252f45] border border-[#ED8839]/40 text-xs font-semibold text-[#F5A864] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Wand2 size={14} />
                    <span>12 вариантов</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void handleCopy('svg')}
                  className="px-3.5 py-2 rounded-lg bg-[#1a1f29] hover:bg-[#242a37] border border-white/[0.1] text-xs font-semibold text-[#F3F5F8] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedMode === 'svg' ? (
                    <Check size={14} className="text-[#76C88C]" />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span>
                    {copiedMode === 'svg'
                      ? activeVariantIsPng
                        ? 'IMG скопирован'
                        : 'SVG скопирован'
                      : activeVariantIsPng
                        ? 'Копировать IMG'
                        : selectedIcon.source === 'studio' && !activeOfficialVariant
                          ? 'Копировать TSX'
                          : 'Копировать SVG'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy('jsx')}
                  className="px-3.5 py-2 rounded-lg bg-[#ED8839] hover:bg-[#f2954b] text-[#111317] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedMode === 'jsx' ? <Check size={14} /> : <Code2 size={14} />}
                  <span>{copiedMode === 'jsx' ? 'JSX скопирован' : 'Копировать JSX'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
