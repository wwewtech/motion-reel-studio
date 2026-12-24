import React, { Suspense, lazy, useState } from 'react';
import { LIBRARY_STATS } from '../../library/libraryStats';
import type { CatalogIconItem } from '../../library/iconCatalog';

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

/**
 * Each library section is its own lazy chunk. The icon pack alone carries the
 * icon catalogue and logo history (~1.5 MB), which Open UI or the leaders
 * gallery should never have to download.
 */
const LibraryIcons = lazy(() =>
  import('./LibraryIcons').then((module) => ({ default: module.LibraryIcons })),
);
const LogoHistoryView = lazy(() =>
  import('./LogoHistoryView').then((module) => ({ default: module.LogoHistoryView })),
);
const OpenUiView = lazy(() =>
  import('./OpenUiView').then((module) => ({ default: module.OpenUiView })),
);
const StandardComponentsKit = lazy(() =>
  import('./StandardComponentsKit').then((module) => ({
    default: module.StandardComponentsKit,
  })),
);
const TechLeadersGallery = lazy(() =>
  import('./TechLeadersGallery').then((module) => ({ default: module.TechLeadersGallery })),
);
const VariantForgeView = lazy(() =>
  import('./VariantForgeView').then((module) => ({ default: module.VariantForgeView })),
);

const SECTIONS: { id: LibrarySection; label: string; count: number | null }[] = [
  { id: 'icons', label: 'Пак иконок', count: LIBRARY_STATS.icons },
  { id: 'history', label: 'История логотипов', count: LIBRARY_STATS.logoHistories },
  { id: 'forge', label: 'Генератор вариантов', count: null },
  { id: 'leaders', label: 'Личности IT и ИИ', count: LIBRARY_STATS.leaders },
  { id: 'components', label: 'Компоненты и графика', count: LIBRARY_STATS.components },
  { id: 'openui', label: 'Open UI', count: null },
];

function SectionFallback() {
  return (
    <div className="flex items-center justify-center gap-3 py-24">
      <div className="h-6 w-6 rounded-sm border-2 border-line-strong border-t-accent animate-spin" />
      <p className="text-ui text-ink-faint">Загружаем раздел…</p>
    </div>
  );
}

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

  /** Set when another section says "open this icon in the pack". */
  const [iconTarget, setIconTarget] = useState<{
    id: string;
    variantKey: string | null;
  } | null>(null);
  /** Set when the history or the icon pack sends a brand to the variant forge. */
  const [forgeTarget, setForgeTarget] = useState<{
    item: CatalogIconItem;
    variantKey: string | null;
  } | null>(null);

  const handleOpenIconFromHistory = (iconId: string, eraKey?: string) => {
    setIconTarget({ id: iconId, variantKey: eraKey ? `history:${eraKey}` : null });
    setSection('icons');
  };

  const handleOpenInForge = (item: CatalogIconItem, variantKey: string | null) => {
    setForgeTarget({ item, variantKey });
    setSection('forge');
  };

  return (
    <div className="h-full flex flex-col min-h-0 bg-ground">
      {/* View header — title, real counts, segmented switcher */}
      <header className="shrink-0 border-b border-line bg-ground">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-5 pb-4">
          <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-x-6 gap-y-4">
            <div className="min-w-0">
              <h1 className="text-title font-semibold text-ink">Дизайн-система и пак иконок</h1>
              <p className="text-ui text-ink-muted mt-1.5">
                <span className="font-mono tnum text-ink">
                  {LIBRARY_STATS.icons.toLocaleString('ru-RU')}
                </span>{' '}
                брендов и иконок ·{' '}
                <span className="font-mono tnum text-ink">
                  {LIBRARY_STATS.iconVariants.toLocaleString('ru-RU')}
                </span>{' '}
                официальных вариантов ·{' '}
                <span className="font-mono tnum text-ink">{LIBRARY_STATS.logoHistories}</span>{' '}
                историй эволюции (
                <span className="font-mono tnum text-ink">{LIBRARY_STATS.logoEras}</span> эпох) ·{' '}
                <span className="font-mono tnum text-ink">{LIBRARY_STATS.leaders}</span> портретов
                IT/ИИ · <span className="font-mono tnum text-ink">{LIBRARY_STATS.components}</span>{' '}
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
        </div>
      </header>

      {/* Scrollable workspace body */}
      <Suspense fallback={<SectionFallback />}>
        {section === 'icons' ? (
          <LibraryIcons
            key={`${iconTarget?.id ?? ''}:${iconTarget?.variantKey ?? ''}`}
            initialIconId={iconTarget?.id ?? null}
            initialVariantKey={iconTarget?.variantKey ?? null}
            onOpenInForge={handleOpenInForge}
            onShowHistory={() => setSection('history')}
          />
        ) : section === 'openui' ? (
          <OpenUiView initialRef={openUiRef} onRefChange={(ref) => onOpenUiRefChange?.(ref)} />
        ) : section === 'history' ? (
          <div className="flex-1 min-h-0 overflow-y-auto studio-scroll">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5">
              <LogoHistoryView
                onOpenIconInCatalog={handleOpenIconFromHistory}
                onOpenEraInForge={(item, variantKey) => handleOpenInForge(item, variantKey)}
              />
            </div>
          </div>
        ) : section === 'leaders' ? (
          <div className="flex-1 min-h-0 overflow-y-auto studio-scroll">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5">
              <TechLeadersGallery />
            </div>
          </div>
        ) : section === 'components' ? (
          <div className="flex-1 min-h-0 overflow-y-auto studio-scroll">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5">
              <StandardComponentsKit />
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto studio-scroll">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5">
              <VariantForgeView
                key={`${forgeTarget?.item.id ?? ''}:${forgeTarget?.variantKey ?? ''}`}
                initialItem={forgeTarget?.item ?? null}
                initialVariantKey={forgeTarget?.variantKey ?? null}
              />
            </div>
          </div>
        )}
      </Suspense>
    </div>
  );
};
