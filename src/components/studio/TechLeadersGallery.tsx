import React, { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, ExternalLink, Search, X } from 'lucide-react';
import {
  TECH_LEADERS,
  type LeaderGroup,
  type TechLeaderRecord,
} from '../../library/techLeadersData';

type FrameStyle = 'speaker' | 'lowerthird' | 'quote' | 'circle' | 'portrait';

const GROUP_TABS: { id: LeaderGroup; label: string }[] = [
  { id: 'all', label: `Все (${TECH_LEADERS.length})` },
  {
    id: 'ai',
    label: `AI и нейросети (${TECH_LEADERS.filter((l) => l.group === 'ai').length})`,
  },
  {
    id: 'ceo',
    label: `CEO и основатели (${TECH_LEADERS.filter((l) => l.group === 'ceo').length})`,
  },
  {
    id: 'legends',
    label: `Легенды IT (${TECH_LEADERS.filter((l) => l.group === 'legends').length})`,
  },
  {
    id: 'creators',
    label: `Медиа и креаторы (${TECH_LEADERS.filter((l) => l.group === 'creators').length})`,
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

function buildLeaderJsx(leader: TechLeaderRecord, frame: FrameStyle): string {
  if (frame === 'speaker') {
    return `<div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#14171F] border border-white/15">\n  <img src="${leader.imageSrc}" alt="${leader.name}" className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-[#ED8839]" />\n  <div>\n    <div className="text-sm font-bold text-white">${leader.ruName}</div>\n    <div className="text-xs text-[#9BA3B2]">${leader.role}</div>\n  </div>\n</div>`;
  }
  if (frame === 'lowerthird') {
    return `<div className="inline-flex items-center gap-3.5 pl-2 pr-5 py-2 rounded-r-2xl bg-[#11141C]/95 border-l-4 border-[#ED8839] shadow-2xl">\n  <img src="${leader.imageSrc}" alt="${leader.name}" className="w-11 h-11 rounded-xl object-cover object-top" />\n  <div>\n    <div className="text-[11px] uppercase tracking-wider font-bold text-[#ED8839]">${leader.company}</div>\n    <div className="text-sm font-extrabold text-white">${leader.ruName}</div>\n    <div className="text-xs text-[#9BA3B2]">${leader.role}</div>\n  </div>\n</div>`;
  }
  if (frame === 'quote') {
    return `<figure className="max-w-sm rounded-2xl bg-[#151923] border border-white/12 p-4">\n  <div className="flex items-center gap-3 mb-2.5">\n    <img src="${leader.imageSrc}" alt="${leader.name}" className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#ED8839]" />\n    <div>\n      <figcaption className="text-xs font-bold text-white">${leader.ruName}</figcaption>\n      <div className="text-[11px] text-[#8E95A3]">${leader.role}</div>\n    </div>\n  </div>\n  <blockquote className="text-xs text-[#E5E9F0] leading-relaxed">«Ваш тезис для ролика»</blockquote>\n</figure>`;
  }
  return `<img src="${leader.imageSrc}" alt="${leader.name}" className="${
    frame === 'circle' ? 'w-20 h-20 rounded-full' : 'w-24 h-24 rounded-2xl'
  } object-cover object-top ring-2 ring-white/20" />`;
}

export const TechLeadersGallery: React.FC = () => {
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
    void navigator.clipboard?.writeText(buildLeaderJsx(leader, frame)).catch(() => {});
    setCopiedSlug(leader.slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === leader.slug ? null : prev));
    }, 1500);
  };

  return (
    <div className="space-y-4">
      {/* Search + Video Frame Style Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B8C] pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Поиск по ${TECH_LEADERS.length} персонам IT/ИИ: Альтман, Хуанг, Лян Вэньфэн, Джек Ма, Дуров, Брин, MKBHD, Тьюринг...`}
            aria-label="Поиск личностей IT и ИИ"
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

        {/* 5 Video Frame Style Presets */}
        <div
          className="inline-flex items-center p-0.5 rounded-lg bg-[#13161d] border border-white/[0.08] self-start xl:self-auto shrink-0 flex-wrap gap-0.5"
          role="group"
          aria-label="Стиль превью портрета"
        >
          {(
            [
              { id: 'speaker', label: 'Плашка спикера' },
              { id: 'lowerthird', label: 'Нижний титр' },
              { id: 'quote', label: 'Карточка цитаты' },
              { id: 'circle', label: 'Аватар' },
              { id: 'portrait', label: 'Портрет 1:1' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFrame(opt.id)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                frame === opt.id
                  ? 'bg-[#232834] text-[#F5F7FA] font-semibold'
                  : 'text-[#8C94A3] hover:text-[#E5E9F0]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Company / Region Pills */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="text-[#6F7787] mr-0.5">Быстрый фильтр:</span>
        {QUICK_LEADER_FILTERS.map((term) => {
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

      {/* Group Tabs + Source Note */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Категории личностей"
        >
          {GROUP_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={group === tab.id}
              onClick={() => setGroup(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                group === tab.id
                  ? 'bg-[#ED8839] text-[#111317]'
                  : 'bg-[#14171f] text-[#9BA3B2] hover:text-[#F5F7FA] border border-white/[0.07]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-[#7E8798]">
          Реальные фото загружены из Wikipedia / Wikimedia Commons · {filtered.length} из{' '}
          {TECH_LEADERS.length}
        </span>
      </div>

      {/* Leaders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 pb-6">
        {filtered.map((leader) => {
          const isCopied = copiedSlug === leader.slug;
          return (
            <article
              key={leader.slug}
              className="rounded-2xl bg-[#12151c] border border-white/[0.08] hover:border-white/[0.16] transition-colors overflow-hidden flex flex-col"
            >
              {/* Video-ready Portrait Preview */}
              <div className="h-[162px] bg-[#0e1016] border-b border-white/[0.06] flex items-center justify-center p-3.5 relative">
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
                        {leader.ruName}
                      </div>
                      <div className="text-[11px] text-[#9AA2B1] truncate">{leader.role}</div>
                      <div className="text-[10px] font-mono text-[#ED8839] mt-0.5 truncate">
                        {leader.company}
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
                        {leader.company}
                      </div>
                      <div className="text-[13px] font-extrabold text-white truncate">
                        {leader.ruName}
                      </div>
                      <div className="text-[10.5px] text-[#9AA2B1] truncate">{leader.role}</div>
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
                          {leader.ruName}
                        </div>
                        <div className="text-[10px] text-[#8E95A3] truncate">{leader.company}</div>
                      </div>
                    </div>
                    <p className="text-[11px] leading-[1.35] text-[#D8DEE9] italic">
                      «Ключевая цитата спикера для видео-врезки»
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
                    <span className="text-xs font-semibold text-[#E5E9F0]">{leader.company}</span>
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

              {/* Card Info + Actions */}
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#F5F7FA] truncate">{leader.ruName}</h3>
                    <span className="text-[11px] text-[#7E8798] truncate">{leader.name}</span>
                  </div>
                  <p className="text-xs text-[#9BA3B2] mt-0.5 truncate">{leader.role}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                  <a
                    href={leader.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-[#7E8798] hover:text-[#D8DEE9] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Wikimedia</span>
                    <ExternalLink size={11} />
                  </a>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={leader.imageSrc}
                      download={`${leader.slug}.${leader.imageSrc.split('.').pop() ?? 'jpg'}`}
                      aria-label={`Скачать фото ${leader.ruName}`}
                      className="p-1.5 rounded-md bg-white/[0.06] hover:bg-white/[0.14] text-[#AEB6C4] hover:text-white transition-colors"
                      title="Скачать портрет"
                    >
                      <Download size={12} />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(leader)}
                      className="px-2.5 py-1 rounded-md bg-white/[0.07] hover:bg-white/[0.14] text-[11px] font-semibold text-[#F3F5F8] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      {isCopied ? (
                        <Check size={12} className="text-[#76C88C]" />
                      ) : frame === 'speaker' || frame === 'lowerthird' || frame === 'quote' ? (
                        <Code2 size={12} />
                      ) : (
                        <Copy size={12} />
                      )}
                      <span>{isCopied ? 'Скопировано' : 'JSX'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
