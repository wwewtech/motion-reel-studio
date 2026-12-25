import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Play, Search, Tag, X } from 'lucide-react';
import {
  countOpenUiFacet,
  filterOpenUi,
  formatOpenUiDuration,
  loadOpenUiCatalog,
  loadOpenUiDetails,
  loadOpenUiGuide,
  openUiGuideUrl,
  openUiPosterUrl,
  OpenUiError,
  type OpenUiCatalog,
  type OpenUiDetails,
  type OpenUiDetailsIndex,
  type OpenUiEntry,
  type OpenUiSection,
} from '../../library/openUiCatalog';
import type { StringKey } from '../../i18n';
import { useLocale } from '../../ui/locale';

const SECTIONS: { id: OpenUiSection | 'all'; labelKey: StringKey }[] = [
  { id: 'all', labelKey: 'openui.all' },
  { id: 'shots', labelKey: 'openui.shots' },
  { id: 'appsites', labelKey: 'openui.appsites' },
  { id: 'motion', labelKey: 'openui.motion' },
];

const PAGE_SIZE = 48;

let cachedCatalog: Promise<OpenUiCatalog> | null = null;
let cachedDetails: Promise<OpenUiDetailsIndex> | null = null;

function getCatalog(): Promise<OpenUiCatalog> {
  if (!cachedCatalog) {
    cachedCatalog = loadOpenUiCatalog().catch((error) => {
      cachedCatalog = null;
      throw error;
    });
  }
  return cachedCatalog;
}

function getDetails(): Promise<OpenUiDetailsIndex> {
  if (!cachedDetails) {
    cachedDetails = loadOpenUiDetails().catch((error) => {
      cachedDetails = null;
      throw error;
    });
  }
  return cachedDetails;
}

interface OpenUiViewProps {
  /** Deep-link target: open this reference's dialog on first load. */
  initialRef?: string | null;
  onRefChange?: (ref: string | null) => void;
}

/** Open UI is a remote library; a failed load must be retryable. */
export const OpenUiView: React.FC<OpenUiViewProps> = ({ initialRef = null, onRefChange }) => {
  const { locale, t } = useLocale();
  const [catalog, setCatalog] = useState<OpenUiCatalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<OpenUiSection | 'all'>('all');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);
  // The dialog is keyed by reference code, so a deep-linked URL can open the
  // card as soon as the catalogue arrives and the URL can always be rebuilt.
  const [activeRef, setActiveRef] = useState<string | null>(initialRef);
  const [details, setDetails] = useState<OpenUiDetails | null>(null);
  const [detailsError, setDetailsError] = useState(false);
  const [guide, setGuide] = useState<string | null>(null);
  const [guideError, setGuideError] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const active = useMemo<OpenUiEntry | null>(() => {
    if (!catalog || !activeRef) return null;
    return catalog.entries.find((item) => item.ref === activeRef) ?? null;
  }, [catalog, activeRef]);

  // Descriptions and prompts load when a card opens, not with the gallery.
  useEffect(() => {
    const ref = activeRef;
    if (!ref) return;
    let cancelled = false;
    getDetails()
      .then((index) => {
        if (!cancelled) {
          setDetails(index.details[ref] ?? null);
          setDetailsError(false);
        }
      })
      .catch(() => {
        if (!cancelled) setDetailsError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [activeRef]);

  // The upstream DESIGN.md guide is fetched on demand and never vendored.
  useEffect(() => {
    const ref = activeRef;
    if (!ref) return;
    const controller = new AbortController();
    loadOpenUiGuide(ref, controller.signal)
      .then((text) => {
        setGuide(text);
        setGuideError(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setGuide(null);
        setGuideError(true);
      });
    return () => controller.abort();
  }, [activeRef]);

  useEffect(() => {
    onRefChange?.(active?.ref ?? null);
  }, [active, onRefChange]);

  useEffect(() => {
    let cancelled = false;
    getCatalog()
      .then((loaded) => {
        if (!cancelled) {
          setCatalog(loaded);
          setError(null);
        }
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          if (reason instanceof OpenUiError) {
            setError(
              t(`openui.error.${reason.code}` as StringKey, { detail: reason.detail ?? '' }),
            );
          } else {
            setError(reason instanceof Error ? reason.message : t('openui.unknownError'));
          }
        }
      });
    return () => {
      cancelled = true;
    };
  }, [attempt, t]);

  // The detail dialog is modal: Escape closes it, Tab stays inside it and focus
  // returns to the card that opened it. The trigger is captured at click time
  // because `autoFocus` moves focus before this effect runs.
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveRef(null);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !dialogRef.current.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      restoreFocusRef.current?.focus();
    };
  }, [active]);

  const filtered = useMemo(
    () => (catalog ? filterOpenUi(catalog.entries, { query, section, category, tag }) : []),
    [catalog, query, section, category, tag],
  );

  const categories = useMemo(
    () => (catalog ? countOpenUiFacet(catalog.entries, 'category') : []),
    [catalog],
  );
  const tags = useMemo(
    () => (catalog ? countOpenUiFacet(catalog.entries, 'tag').slice(0, 24) : []),
    [catalog],
  );

  // A filter change should not leave the reader halfway down the previous
  // results. The scroll container is the library shell above this view, so
  // walk up to whichever ancestor actually scrolls.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let node = rootRef.current?.parentElement ?? null;
    while (node) {
      const { overflowY } = getComputedStyle(node);
      if (/(auto|scroll)/.test(overflowY)) {
        node.scrollTop = 0;
        break;
      }
      node = node.parentElement;
    }
  }, [query, section, category, tag]);

  const hasFilters = Boolean(query || section !== 'all' || category || tag);
  const resetFilters = () => {
    setQuery('');
    setSection('all');
    setCategory('');
    setTag('');
    setVisible(PAGE_SIZE);
  };

  if (!catalog && !error) {
    return <p className="text-ui text-ink-muted py-16 text-center">{t('openui.loading')}</p>;
  }

  if (error) {
    return (
      <div className="rounded-lg bg-surface px-6 py-12 text-center">
        <p className="text-body text-ink">{t('openui.loadError')}</p>
        <p className="text-ui text-ink-muted mt-1.5">{error}</p>
        <button
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
          className="btn btn--ghost mt-4"
        >
          {t('openui.retry')}
        </button>
      </div>
    );
  }

  if (!catalog) return null;

  const shown = filtered.slice(0, visible);

  return (
    <div ref={rootRef} className="space-y-5 min-w-0">
      <p className="text-ui text-ink-muted max-w-3xl">
        {t('openui.lead', {
          count: catalog.entries.length,
          shots: catalog.counts.shots,
          appsites: catalog.counts.appsites,
          motion: catalog.counts.motion,
        })}
      </p>

      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
        />
        <input
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisible(PAGE_SIZE);
          }}
          placeholder={t('openui.searchPlaceholder')}
          aria-label={t('openui.searchAria')}
          className="w-full h-11 pl-10 pr-10 rounded-sm bg-surface border border-line text-body text-ink placeholder:text-ink-faint transition-colors hover:border-line-strong"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setVisible(PAGE_SIZE);
            }}
            aria-label={t('openui.clearSearch')}
            className="btn btn--icon absolute right-1 top-1/2 -translate-y-1/2"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Section + category */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div
            className="segment flex-wrap self-start"
            role="group"
            aria-label={t('openui.sectionAria')}
          >
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={section === item.id}
                onClick={() => {
                  setSection(item.id);
                  setVisible(PAGE_SIZE);
                }}
                className="segment__item inline-flex items-center gap-1.5 font-sans text-ui px-3 py-2"
              >
                {t(item.labelKey)}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-ui text-ink-faint">
            <span>{t('openui.category')}</span>
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setVisible(PAGE_SIZE);
              }}
              className="h-9 rounded-sm bg-surface border border-line px-2 text-ui text-ink"
            >
              <option value="">{t('openui.allCategories')}</option>
              {categories.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.value} ({item.count})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-ui text-ink-faint inline-flex items-center gap-1.5">
            <Tag size={13} />
            {t('openui.tags')}
          </span>
          {tags.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={tag === item.value}
              onClick={() => {
                setTag(tag === item.value ? '' : item.value);
                setVisible(PAGE_SIZE);
              }}
              className={`text-ui px-2 py-1 rounded-xs transition-colors ${
                tag === item.value ? 'bg-raised text-ink' : 'text-ink-faint hover:text-ink'
              }`}
            >
              {item.value}
              <span className="font-mono tnum text-micro text-ink-faint ml-1">{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-ui text-ink-muted">
        <p>
          {t('openui.showing', { shown: shown.length, total: filtered.length })}
          {hasFilters && (
            <>
              {' '}
              · {t('openui.filterLabel')}:{' '}
              <button
                type="button"
                onClick={resetFilters}
                className="text-ink underline underline-offset-2"
              >
                {t('openui.reset')}
              </button>
            </>
          )}
        </p>
        <span className="text-micro text-ink-faint">
          {t('openui.catalogSource')}{' '}
          <span className="font-mono">{catalog.source.replace('https://github.com/', '')}</span>
        </span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-lg bg-surface px-6 py-14 text-center">
          <p className="text-body text-ink">{t('openui.empty')}</p>
          <p className="text-ui text-ink-muted mt-1.5">{t('openui.emptyHint')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 pb-4">
          {shown.map((entry) => (
            <button
              key={entry.ref}
              type="button"
              onClick={(event) => {
                restoreFocusRef.current = event.currentTarget;
                setActiveRef(entry.ref);
              }}
              aria-label={`${entry.title} — ${entry.app}`}
              className="group text-left rounded-lg bg-surface overflow-hidden flex flex-col transition-colors hover:bg-raised focus-visible:outline-offset-2"
            >
              <span className="relative block aspect-square w-full bg-ground overflow-hidden">
                <img
                  src={openUiPosterUrl(entry.poster, 480)}
                  srcSet={`${openUiPosterUrl(entry.poster, 320)} 320w, ${openUiPosterUrl(entry.poster, 480)} 480w, ${openUiPosterUrl(entry.poster, 640)} 640w`}
                  sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 h-7 w-7 rounded-sm bg-ground/85 text-ink inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play size={13} />
                </span>
              </span>
              <span className="p-2.5 min-w-0">
                <span className="block text-micro text-ink-faint truncate">{entry.app}</span>
                <span className="block text-ui text-ink leading-snug line-clamp-2 mt-0.5">
                  {entry.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {visible < filtered.length && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((n) => n + PAGE_SIZE)}
            className="btn btn--ghost"
          >
            {t('openui.showMore', { count: Math.min(PAGE_SIZE, filtered.length - visible) })}
          </button>
        </div>
      )}

      {/* Detail dialog */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 bg-ground/80 grid place-items-center p-4 sm:p-8"
          onClick={() => setActiveRef(null)}
        >
          <div
            ref={dialogRef}
            className="w-full max-w-[720px] max-h-[88vh] overflow-y-auto studio-scroll rounded-lg bg-surface border border-line"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-4 border-b border-line">
              <div className="min-w-0">
                <p className="text-ui text-ink-faint">{active.app}</p>
                <h3 className="text-title font-semibold text-ink mt-0.5">{active.title}</h3>
                <p className="text-micro text-ink-faint mt-1.5 font-mono">
                  #{active.ref}
                  {active.category ? ` · ${active.category}` : ''}
                  {active.size ? ` · ${active.size}` : ''}
                  {active.duration ? ` · ${formatOpenUiDuration(active.duration, locale)}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRef(null)}
                aria-label={t('openui.close')}
                className="btn btn--icon shrink-0"
                autoFocus
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <video
                key={active.ref}
                src={active.video}
                poster={active.poster}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-square bg-ground rounded-md"
              />

              {details?.short && <p className="text-body text-ink">{details.short}</p>}
              {detailsError && <p className="text-ui text-ink-faint">{t('openui.detailsError')}</p>}
              {details?.prompt && (
                <div className="rounded-md bg-ground border border-line p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-micro text-ink-faint">{t('openui.prompt')}</p>
                    <button
                      type="button"
                      onClick={() =>
                        void navigator.clipboard?.writeText(details.prompt).catch(() => {})
                      }
                      className="text-ui text-ink-faint hover:text-ink"
                    >
                      {t('openui.copy')}
                    </button>
                  </div>
                  <p className="text-ui text-ink-muted mt-1.5 leading-relaxed">{details.prompt}</p>
                </div>
              )}

              {active.tags.length > 0 && (
                <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                  {active.tags.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setTag(item);
                        setVisible(PAGE_SIZE);
                        setActiveRef(null);
                      }}
                      className="text-ui text-ink-faint hover:text-ink"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={openUiGuideUrl(active.ref)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <ExternalLink size={14} />
                  <span>{t('openui.guide')}</span>
                </a>
                <a
                  href={`${catalog.source}/blob/main/guides/references/${encodeURIComponent(active.ref)}/DESIGN.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <ExternalLink size={14} />
                  <span>{t('openui.guideGithub')}</span>
                </a>
                <a
                  href={catalog.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <ExternalLink size={14} />
                  <span>{t('openui.repo')}</span>
                </a>
              </div>

              {details && details.long && (
                <div className="space-y-1.5">
                  <p className="text-micro text-ink-faint">{t('openui.howItWorks')}</p>
                  <p className="text-ui text-ink-muted leading-relaxed">{details.long}</p>
                </div>
              )}

              {(guide || guideError) && (
                <details className="rounded-md bg-ground border border-line p-3">
                  <summary className="text-micro text-ink-faint cursor-pointer">
                    {t('openui.guidePanel')}
                  </summary>
                  {guideError ? (
                    <p className="text-ui text-ink-muted mt-2">{t('openui.guideError')}</p>
                  ) : (
                    <pre className="mt-2 whitespace-pre-wrap text-ui text-ink-muted leading-relaxed font-sans">
                      {guide}
                    </pre>
                  )}
                </details>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
