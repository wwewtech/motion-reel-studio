import React, { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, ExternalLink, Search, X } from 'lucide-react';
import {
  TECH_LEADERS,
  type LeaderGroup,
  type TechLeaderRecord,
} from '../../library/techLeadersData';
import { useLocale } from '../../ui/locale';
import { localize } from '../../i18n/localize';
import type { StringKey } from '../../i18n';

type FrameStyle = 'speaker' | 'lowerthird' | 'quote' | 'circle' | 'portrait';

const GROUP_TABS: { id: LeaderGroup; labelKey: StringKey; count: number }[] = [
  { id: 'all', labelKey: 'leaders.groupAll', count: TECH_LEADERS.length },
  {
    id: 'ai',
    labelKey: 'leaders.groupAi',
    count: TECH_LEADERS.filter((l) => l.group === 'ai').length,
  },
  {
    id: 'ceo',
    labelKey: 'leaders.groupCeo',
    count: TECH_LEADERS.filter((l) => l.group === 'ceo').length,
  },
  {
    id: 'legends',
    labelKey: 'leaders.groupLegends',
    count: TECH_LEADERS.filter((l) => l.group === 'legends').length,
  },
  {
    id: 'creators',
    labelKey: 'leaders.groupCreators',
    count: TECH_LEADERS.filter((l) => l.group === 'creators').length,
  },
];

const QUICK_LEADER_FILTERS = [
  'OpenAI',
  'Anthropic',
  'Google',
  'Apple',
  'NVIDIA',
  'China',
  'Russia',
  'Linux',
  'YouTube',
] as const;

function displayName(leader: TechLeaderRecord, locale: 'ru' | 'en'): string {
  return locale === 'en' ? leader.name : leader.ruName;
}

function buildLeaderJsx(
  leader: TechLeaderRecord,
  frame: FrameStyle,
  locale: 'ru' | 'en',
  quote = '',
): string {
  const name = displayName(leader, locale);
  const role = localize(locale, leader.role);
  const company = localize(locale, leader.company);
  if (frame === 'speaker') {
    return `<div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#14171F] border border-white/15">\n  <img src="${leader.imageSrc}" alt="${leader.name}" className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-[#ED8839]" />\n  <div>\n    <div className="text-sm font-bold text-white">${name}</div>\n    <div className="text-xs text-[#9BA3B2]">${role}</div>\n  </div>\n</div>`;
  }
  if (frame === 'lowerthird') {
    return `<div className="inline-flex items-center gap-3.5 pl-2 pr-5 py-2 rounded-r-2xl bg-[#11141C]/95 border-l-4 border-[#ED8839] shadow-2xl">\n  <img src="${leader.imageSrc}" alt="${leader.name}" className="w-11 h-11 rounded-xl object-cover object-top" />\n  <div>\n    <div className="text-[11px] uppercase tracking-wider font-bold text-[#ED8839]">${company}</div>\n    <div className="text-sm font-extrabold text-white">${name}</div>\n    <div className="text-xs text-[#9BA3B2]">${role}</div>\n  </div>\n</div>`;
  }
  if (frame === 'quote') {
    return `<figure className="max-w-sm rounded-2xl bg-[#151923] border border-white/12 p-4">\n  <div className="flex items-center gap-3 mb-2.5">\n    <img src="${leader.imageSrc}" alt="${leader.name}" className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#ED8839]" />\n    <div>\n      <figcaption className="text-xs font-bold text-white">${name}</figcaption>\n      <div className="text-[11px] text-[#8E95A3]">${role}</div>\n    </div>\n  </div>\n  <blockquote className="text-xs text-[#E5E9F0] leading-relaxed">${quote}</blockquote>\n</figure>`;
  }
  return `<img src="${leader.imageSrc}" alt="${leader.name}" className="${
    frame === 'circle' ? 'w-20 h-20 rounded-full' : 'w-24 h-24 rounded-2xl'
  } object-cover object-top ring-2 ring-white/20" />`;
}

export const TechLeadersGallery: React.FC = () => {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState<string>('');
  const [group, setGroup] = useState<LeaderGroup>('all');
  const [frame, setFrame] = useState<FrameStyle>('speaker');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return TECH_LEADERS.filter((l) => {
      if (group !== 'all' && l.group !== group) return false;
      if (tokens.length === 0) return true;
      return tokens.every((t) => l.tags.includes(t));
    });
  }, [query, group]);

  const handleCopy = (leader: TechLeaderRecord) => {
    void navigator.clipboard
      ?.writeText(buildLeaderJsx(leader, frame, locale, t('leaders.quotePlaceholder')))
      .catch(() => {});
    setCopiedSlug(leader.slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === leader.slug ? null : prev));
    }, 1500);
  };

  return (
    <div className="space-y-4 min-w-0">
      {/* Search + video frame style preset */}
      <div className="flex flex-col xl:flex-row xl:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('leaders.searchPlaceholder', { count: TECH_LEADERS.length })}
            aria-label={t('leaders.search')}
            className="w-full h-11 pl-10 pr-10 rounded-sm bg-surface border border-line text-body text-ink placeholder:text-ink-faint transition-colors hover:border-line-strong"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('leaders.clearSearch')}
              className="btn btn--icon absolute right-1 top-1/2 -translate-y-1/2"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Video frame style presets */}
        <div
          className="segment self-start xl:self-auto shrink-0 flex-wrap"
          role="group"
          aria-label={t('leaders.previewStyle')}
        >
          {(
            [
              { id: 'speaker', labelKey: 'leaders.styleBadge' },
              { id: 'lowerthird', labelKey: 'leaders.styleLowerThird' },
              { id: 'quote', labelKey: 'leaders.styleQuote' },
              { id: 'circle', labelKey: 'leaders.styleAvatar' },
              { id: 'portrait', labelKey: 'leaders.stylePortrait' },
            ] as { id: FrameStyle; labelKey: StringKey }[]
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={frame === opt.id}
              onClick={() => setFrame(opt.id)}
              className="segment__item font-sans text-ui px-3 py-2"
            >
              {t(opt.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Quick company / region filters */}
      <div className="flex items-center gap-x-2 gap-y-1.5 flex-wrap">
        <span className="text-ui text-ink-faint mr-1">{t('leaders.quickFilter')}</span>
        {QUICK_LEADER_FILTERS.map((term) => {
          const active = query.toLowerCase() === term.toLowerCase();
          return (
            <button
              key={term}
              type="button"
              aria-pressed={active}
              onClick={() => setQuery(active ? '' : term)}
              className={`inline-flex min-h-9 items-center text-ui px-2 rounded-xs transition-colors cursor-pointer ${
                active ? 'bg-raised text-ink' : 'text-ink-faint hover:text-ink hover:bg-surface'
              }`}
            >
              {term}
            </button>
          );
        })}
      </div>

      {/* Group tabs + source note */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label={t('leaders.groupAria')}
        >
          {GROUP_TABS.map((tab) => {
            const active = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGroup(tab.id)}
                className={`inline-flex min-h-9 items-center gap-1.5 px-2 rounded-sm text-ui transition-colors cursor-pointer ${
                  active ? 'bg-raised text-ink' : 'text-ink-faint hover:text-ink hover:bg-surface'
                }`}
              >
                <span>{t(tab.labelKey)}</span>
                <span
                  className={`font-mono tnum text-micro ${
                    active ? 'text-ink-muted' : 'text-ink-faint'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-ui text-ink-muted">
          {t('leaders.sourceNote', {
            shown: filtered.length,
            total: TECH_LEADERS.length,
          })}
        </span>
      </div>

      {/* Leaders grid */}
      {filtered.length === 0 ? (
        <div className="rounded-lg bg-surface px-6 py-14 text-center">
          <p className="text-body text-ink">{t('leaders.empty', { query })}</p>
          <p className="text-ui text-ink-muted mt-1.5">{t('leaders.emptyHint')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 pb-6">
          {filtered.map((leader) => {
            const isCopied = copiedSlug === leader.slug;
            return (
              <article
                key={leader.slug}
                className="rounded-lg bg-surface overflow-hidden flex flex-col min-w-0"
              >
                {/* Video-ready portrait preview — the overlay itself keeps its video styling */}
                <div className="h-[162px] bg-ground flex items-center justify-center p-3.5 relative">
                  {frame === 'speaker' && (
                    <div className="w-full max-w-[274px] rounded-2xl bg-[#161a24] border border-white/[0.12] px-3.5 py-3 flex items-center gap-3 shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
                      <img
                        src={leader.imageSrc}
                        alt={leader.name}
                        loading="lazy"
                        className="w-13 h-13 rounded-full object-cover object-top ring-2 ring-[#ED8839]/80 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold text-[#F5F7FA] truncate">
                          {displayName(leader, locale)}
                        </div>
                        <div className="text-[11px] text-[#9AA2B1] truncate">
                          {localize(locale, leader.role)}
                        </div>
                        <div className="text-[10px] font-mono text-[#ED8839] mt-0.5 truncate">
                          {localize(locale, leader.company)}
                        </div>
                      </div>
                    </div>
                  )}

                  {frame === 'lowerthird' && (
                    <div className="w-full max-w-[278px] rounded-r-xl bg-[#141821] border border-white/[0.1] border-l-[4px] border-l-[#ED8839] px-3 py-2.5 flex items-center gap-3 shadow-xl">
                      <img
                        src={leader.imageSrc}
                        alt={leader.name}
                        loading="lazy"
                        className="w-11 h-11 rounded-lg object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#ED8839] truncate">
                          {localize(locale, leader.company)}
                        </div>
                        <div className="text-[13px] font-extrabold text-white truncate">
                          {displayName(leader, locale)}
                        </div>
                        <div className="text-[10.5px] text-[#9AA2B1] truncate">
                          {localize(locale, leader.role)}
                        </div>
                      </div>
                    </div>
                  )}

                  {frame === 'quote' && (
                    <div className="w-full max-w-[276px] rounded-xl bg-[#161a24] border border-white/[0.1] p-3 shadow-lg">
                      <div className="flex items-center gap-2.5 mb-2">
                        <img
                          src={leader.imageSrc}
                          alt={leader.name}
                          loading="lazy"
                          className="w-9 h-9 rounded-full object-cover object-top ring-2 ring-[#ED8839]/80 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[12px] font-bold text-[#F5F7FA] truncate">
                            {displayName(leader, locale)}
                          </div>
                          <div className="text-[10px] text-[#8E95A3] truncate">
                            {localize(locale, leader.company)}
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] leading-[1.35] text-[#D8DEE9] italic">
                        «{t('leaders.quotePlaceholder')}»
                      </p>
                    </div>
                  )}

                  {frame === 'circle' && (
                    <div className="flex flex-col items-center gap-2">
                      <img
                        src={leader.imageSrc}
                        alt={leader.name}
                        loading="lazy"
                        className="w-[88px] h-[88px] rounded-full object-cover object-top ring-[3px] ring-white/85 shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
                      />
                      <span className="text-xs font-semibold text-[#E5E9F0]">
                        {localize(locale, leader.company)}
                      </span>
                    </div>
                  )}

                  {frame === 'portrait' && (
                    <img
                      src={leader.imageSrc}
                      alt={leader.name}
                      loading="lazy"
                      className="w-[116px] h-[116px] rounded-2xl object-cover object-top ring-1 ring-white/20 shadow-[0_16px_34px_rgba(0,0,0,0.55)]"
                    />
                  )}
                </div>

                {/* Card info + actions */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-body font-semibold text-ink truncate min-w-0">
                        {displayName(leader, locale)}
                      </h3>
                      <span className="text-micro text-ink-faint truncate max-w-[45%] shrink-0">
                        {leader.name}
                      </span>
                    </div>
                    <p
                      className="text-ui text-ink-muted mt-1 truncate"
                      title={localize(locale, leader.role)}
                    >
                      {localize(locale, leader.role)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={leader.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-9 items-center gap-1 text-ui text-ink-faint hover:text-ink transition-colors"
                    >
                      <span>Wikimedia</span>
                      <ExternalLink size={12} />
                    </a>
                    <div className="flex items-center gap-1">
                      <a
                        href={leader.imageSrc}
                        download={`${leader.slug}.${leader.imageSrc.split('.').pop() ?? 'jpg'}`}
                        aria-label={t('leaders.downloadPhotoAria', {
                          name: displayName(leader, locale),
                        })}
                        className="btn btn--icon"
                        title={t('leaders.downloadPortrait')}
                      >
                        <Download size={14} />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(leader)}
                        aria-label={t('leaders.copyJsxAria', { name: displayName(leader, locale) })}
                        className="btn btn--ghost px-3 hover:bg-raised"
                      >
                        {isCopied ? (
                          <Check size={14} />
                        ) : frame === 'speaker' || frame === 'lowerthird' || frame === 'quote' ? (
                          <Code2 size={14} />
                        ) : (
                          <Copy size={14} />
                        )}
                        <span>{isCopied ? t('leaders.copied') : 'JSX'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
