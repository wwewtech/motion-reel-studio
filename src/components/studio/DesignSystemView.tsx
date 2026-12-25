import React, { Suspense, lazy, useState } from 'react';
import { LIBRARY_STATS } from '../../library/libraryStats';
import type { CatalogIconItem } from '../../library/iconCatalog';
import type { StringKey } from '../../i18n';
import { useLocale } from '../../ui/locale';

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

const SECTIONS: { id: LibrarySection; labelKey: StringKey; count: number | null }[] = [
  { id: 'icons', labelKey: 'library.section.icons', count: LIBRARY_STATS.icons },
  { id: 'history', labelKey: 'library.section.history', count: LIBRARY_STATS.logoHistories },
  { id: 'forge', labelKey: 'library.section.forge', count: null },
  { id: 'leaders', labelKey: 'library.section.leaders', count: LIBRARY_STATS.leaders },
  { id: 'components', labelKey: 'library.section.components', count: LIBRARY_STATS.components },
  { id: 'openui', labelKey: 'library.section.openui', count: null },
];

function SectionFallback() {
  const { t } = useLocale();
  return (
    <div className="flex items-center justify-center gap-3 py-24">
      <div className="h-6 w-6 rounded-sm border-2 border-line-strong border-t-accent animate-spin" />
      <p className="text-ui text-ink-faint">{t('library.sectionLoading')}</p>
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
  const { locale, t } = useLocale();
  const numberLocale = locale === 'en' ? 'en-US' : 'ru-RU';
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
              <h1 className="text-title font-semibold text-ink">{t('library.title')}</h1>
              <p className="text-ui text-ink-muted mt-1.5">
                {t('library.counts', {
                  icons: LIBRARY_STATS.icons.toLocaleString(numberLocale),
                  variants: LIBRARY_STATS.iconVariants.toLocaleString(numberLocale),
                  histories: LIBRARY_STATS.logoHistories,
                  eras: LIBRARY_STATS.logoEras,
                  leaders: LIBRARY_STATS.leaders,
                  components: LIBRARY_STATS.components,
                })}
              </p>
            </div>

            <div
              className="segment self-start shrink-0 flex-wrap"
              role="group"
              aria-label={t('library.sectionAria')}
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
                    <span>{t(item.labelKey)}</span>
                    {item.count !== null && (
                      <span className="font-mono tnum text-micro text-ink-faint">
                        {item.count.toLocaleString(numberLocale)}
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
