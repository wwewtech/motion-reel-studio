import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  FileJson,
  Pause,
  Play,
  Search,
  ShieldAlert,
  Terminal,
  X,
} from 'lucide-react';
import {
  BlueFolderIcon,
  BlueKeycapBadge,
  ClaudeStarburstGlyph,
  ClaudeStarburstIcon,
  CodexKnotIcon,
  GreenCheckIcon,
  MarkdownMiniBadge,
  MatrixSpinner,
  TelegramPlaneIcon,
} from '../motion/Icons';
import {
  AuroraDome,
  CaseStepper,
  ClawdFlatIcon,
  NeonSparkleIcon,
  type AuroraTone,
} from '../motion/LightPrimitives';
import { PixelMascot, type MascotVariant } from '../motion/PixelMascot';
import { GlassCard, ProgressTrack, StatusIndicator } from '../motion/Primitives';
import { ALEKSEEV_AVATAR_SRC } from '../../motion/reels';
import { TECH_LEADERS } from '../../library/techLeadersData';
import {
  buildAgentComponentManifest,
  buildSingleComponentAgentSpec,
  COMPONENT_META_BY_ID,
  filterComponentMetadata,
  getTopComponentTags,
  SCENE_ROLE_LABELS,
  SCENE_ROLE_OPTIONS,
  type SceneRoleId,
} from '../../library/componentRegistry';
import { EXTRA_VIDEO_COMPONENTS, type ComponentGroup } from './extraVideoAssets';

interface StandardComponentSpec {
  id: string;
  name: string;
  title: string;
  group: Exclude<ComponentGroup, 'all'>;
  theme: 'dark' | 'light' | 'both';
  description: string;
  snippet: string;
  renderPreview: (t: number, interactiveState: InteractiveState) => React.ReactNode;
}

interface InteractiveState {
  auroraTone: AuroraTone;
  setAuroraTone: (tone: AuroraTone) => void;
  activeStep: number;
  setActiveStep: (step: number) => void;
  effortIdx: number;
  setEffortIdx: (idx: number) => void;
  mascotIdx: number;
  setMascotIdx: (idx: number) => void;
  quoteLeaderIdx: number;
  setQuoteLeaderIdx: (idx: number) => void;
  vsPairIdx: number;
  setVsPairIdx: (idx: number) => void;
  backdropIdx: number;
  setBackdropIdx: (idx: number) => void;
}

const QUOTE_PRESETS = [
  {
    slug: 'sam-altman',
    quote: '«Агенты переходят от автодополнения к автономным инженерам.»',
    tag: 'OpenAI · Keynote',
  },
  {
    slug: 'dario-amodei',
    quote: '«Контекст и честные eval-тесты важнее размера одного промпта.»',
    tag: 'Anthropic · Claude',
  },
  {
    slug: 'jensen-huang',
    quote: '«Вычисления — это новая фабрика токенов для каждого продукта.»',
    tag: 'NVIDIA · GTC',
  },
  {
    slug: 'pavel-durov',
    quote: '«Скорость интерфейса и минимализм всегда побеждают перегруз.»',
    tag: 'Telegram · Founder',
  },
] as const;

const VS_PAIRS = [
  {
    left: {
      name: 'Claude',
      src: '/assets/lobe-icons/claude-color.svg',
      mono: false,
      accent: '#ED8839',
    },
    right: {
      name: 'Codex',
      src: '/assets/lobe-icons/codex-color.svg',
      mono: false,
      accent: '#3B82F6',
    },
  },
  {
    left: {
      name: 'DeepSeek',
      src: '/assets/lobe-icons/deepseek-color.svg',
      mono: false,
      accent: '#60A5FA',
    },
    right: { name: 'OpenAI', src: '/assets/lobe-icons/openai.svg', mono: true, accent: '#E5E9F0' },
  },
] as const;

const STAGE_BACKDROPS = [
  { id: 'grid', label: 'Dark Grid', bg: 'bg-[#12141a] mg-stage-grid', accent: '#ED8839' },
  {
    id: 'mesh',
    label: 'Neon Mesh',
    bg: 'bg-[radial-gradient(circle_at_22%_25%,#1D63ED_0%,#0B1838_55%,#090B12_100%)]',
    accent: '#38BDF8',
  },
  {
    id: 'ember',
    label: 'Warm Ember',
    bg: 'bg-[radial-gradient(circle_at_75%_25%,#C2410C_0%,#2A120A_55%,#110D0C_100%)]',
    accent: '#FB923C',
  },
  {
    id: 'paper',
    label: 'Editorial',
    bg: 'bg-[#F6F7FA]',
    accent: '#1D63ED',
  },
] as const;

const MASCOT_VARIANTS: MascotVariant[] = [
  'laptop',
  'thinking',
  'magnifier',
  'checker',
  'visor',
  'question',
  'wrench',
];

const EFFORT_LEVELS = ['low', 'medium', 'high', 'xhigh', 'max'] as const;

export const STANDARD_COMPONENTS: StandardComponentSpec[] = [
  {
    id: 'kinetic-dark-heading',
    name: 'SceneHeading',
    title: 'Кинетический заголовок (Dark)',
    group: 'typography',
    theme: 'dark',
    description: 'Плавный выход строк из блюра в резкость с задержкой по таймлайну 120 fps.',
    snippet: `<SceneHeading lines={['почему лимиты', 'улетают']} t={lt} startTimes={[0, 0.25]} />`,
    renderPreview: (t) => {
      const cycle = t % 3.2;
      const p1 = Math.min(1, cycle / 0.5);
      const p2 = Math.min(1, Math.max(0, (cycle - 0.3) / 0.5));
      return (
        <div className="w-full h-full bg-[#141518] mg-stage-grid flex flex-col items-center justify-center p-4">
          <div className="text-center font-bold tracking-[-0.025em] leading-[1.15] text-[24px] text-[#F5F7FA]">
            <span
              className="block"
              style={{
                opacity: p1,
                transform: `translateY(${(1 - p1) * 10}px)`,
                filter: p1 < 0.98 ? `blur(${((1 - p1) * 8).toFixed(1)}px)` : 'none',
              }}
            >
              почему лимиты
            </span>
            <span
              className="block"
              style={{
                opacity: p2,
                transform: `translateY(${(1 - p2) * 10}px)`,
                filter: p2 < 0.98 ? `blur(${((1 - p2) * 8).toFixed(1)}px)` : 'none',
              }}
            >
              улетают
            </span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'editorial-light-headline',
    name: 'LightHeadline',
    title: 'Редакционный заголовок + курсив',
    group: 'typography',
    theme: 'light',
    description: 'Контрастный белый экран с синим акцентом #1D63ED и курсивом Playfair Display.',
    snippet: `<LightHeadline lines={['Проверяй диффы', <span className="text-[#1D63ED]">двумя моделями</span>, <span className="font-editorial italic">руками.</span>]} lt={lt} />`,
    renderPreview: () => (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center p-4 text-center">
        <div className="font-semibold tracking-[-0.025em] leading-[1.14] text-[21px] text-[#111318]">
          <span className="block">Проверяй диффы</span>
          <span className="block text-[#1D63ED]">двумя моделями</span>
          <span className="block font-editorial italic font-medium text-[25px] mt-0.5">
            руками.
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'chapter-keycap-hook',
    name: 'ChapterNumberHook',
    title: 'Хук-глава с 3D клавишей',
    group: 'typography',
    theme: 'dark',
    description: 'Фирменный блок старта совета: объёмная синяя клавиша 1–5 + тезис.',
    snippet: `<div className="flex items-center gap-3"><BlueKeycapBadge num={2} size={46} /><span>не выкручивай</span></div>`,
    renderPreview: (t) => {
      const num = (Math.floor(t * 0.6) % 5) + 1;
      return (
        <div className="w-full h-full bg-[#141518] flex flex-col items-center justify-center gap-2 p-4">
          <div className="flex items-center gap-3">
            <span className="text-[22px] font-bold text-[#F5F7FA]">совет</span>
            <BlueKeycapBadge num={num} size={40} />
          </div>
          <span className="text-[13px] text-[#8E95A3]">авто-смена шага 1 → 5</span>
        </div>
      );
    },
  },
  {
    id: 'case-stepper-bar',
    name: 'CaseStepper',
    title: 'Прогресс-степпер 5 кейсов',
    group: 'typography',
    theme: 'light',
    description: 'Интерактивный 5-шаговый индикатор кейсов с галочками и синей активной точкой.',
    snippet: `<CaseStepper activeCase={3} />`,
    renderPreview: (_t, { activeStep, setActiveStep }) => (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center gap-4 p-4">
        <CaseStepper activeCase={activeStep} />
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveStep(s)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                activeStep === s
                  ? 'bg-[#1D63ED] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              #{s}
            </button>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'odometer-stat-callout',
    name: 'OdometerStat',
    title: 'Счётчик-одометр потерь / экономии',
    group: 'typography',
    theme: 'both',
    description: 'Плавный 120fps счётчик валюты или процентов с tabular-nums без дёргания ширины.',
    snippet: `<div className="text-[44px] font-extrabold text-[#EF4444] tabular-nums">−\${formatted}</div>`,
    renderPreview: (t) => {
      const p = (Math.sin(t * 1.4) + 1) / 2;
      const val = Math.round(12000 + p * 28000);
      const fmt = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center p-4">
          <div className="text-[32px] font-extrabold text-[#EF4444] tracking-tight tabular-nums">
            −${fmt}
          </div>
          <div className="text-[12px] text-slate-500 mt-1">оценка потерь студии</div>
        </div>
      );
    },
  },
  {
    id: 'model-limit-card',
    name: 'ModelLimitCard',
    title: 'Карточка лимита модели (Glass)',
    group: 'cards',
    theme: 'dark',
    description:
      'Спекулярная стеклянная карточка с бликом граней, бренд-иконкой и оранжевым баром.',
    snippet: `<GlassCard radius={24} className="p-5"><ClaudeStarburstIcon size={30} /><ProgressTrack percent={88} tone="orange" /></GlassCard>`,
    renderPreview: (t) => {
      const pct = 28 + ((t * 22) % 68);
      return (
        <div className="w-full h-full bg-[#141518] flex flex-col items-center justify-center gap-2.5 p-4">
          <GlassCard radius={18} className="w-full max-w-[260px] px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <ClaudeStarburstIcon size={24} />
                <span className="text-[14px] font-semibold text-[#F5F7FA]">Claude Code</span>
              </div>
              <span className="text-[11px] text-[#7D8594]">ЛИМИТ</span>
            </div>
            <ProgressTrack percent={pct} tone="orange" height={8} />
          </GlassCard>
          <GlassCard radius={18} className="w-full max-w-[260px] px-4 py-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2.5">
                <CodexKnotIcon size={24} />
                <span className="text-[14px] font-semibold text-[#F5F7FA]">Codex</span>
              </div>
              <span className="text-[11px] text-[#7D8594]">ЛИМИТ</span>
            </div>
            <ProgressTrack percent={Math.min(96, pct + 14)} tone="orange" height={8} />
          </GlassCard>
        </div>
      );
    },
  },
  {
    id: 'neon-audit-card',
    name: 'AuditReportCard',
    title: 'Карточка отчёта аудита (Neon)',
    group: 'cards',
    theme: 'light',
    description: 'Светлая карточка с логотипом Gemini/Neon и красными векторными алерт-строками.',
    snippet: `<div className="mg-light-card rounded-[20px] p-5"><NeonSparkleIcon size={22} /> ...</div>`,
    renderPreview: () => (
      <div className="w-full h-full bg-gradient-to-b from-[#0E74E8] to-[#061D42] flex items-center justify-center p-4">
        <div className="w-full max-w-[262px] rounded-[18px] bg-white p-3.5 shadow-xl space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <NeonSparkleIcon size={18} />
            <span className="text-[12.5px] font-bold text-[#111318]">Neon · отчёт аудита</span>
          </div>
          {['Самовольные ограничения', 'Лишняя нагрузка'].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between px-2.5 py-2 rounded-[10px] bg-[#FEF2F0]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <ShieldAlert size={14} className="text-[#F04438] shrink-0" />
                <span className="text-[11.5px] font-bold text-[#111318] truncate">{row}</span>
              </div>
              <span className="w-[18px] h-[18px] rounded-full bg-[#F04438] text-white text-[10px] font-extrabold inline-flex items-center justify-center shrink-0">
                !
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'effort-pill-selector',
    name: 'EffortSelectorPill',
    title: 'Селектор усилия (low → max)',
    group: 'cards',
    theme: 'dark',
    description: 'Интерактивный переключатель глубины рассуждений агента со скользящей подсветкой.',
    snippet: `<EffortSelector active="max" levels={['low','medium','high','xhigh','max']} />`,
    renderPreview: (_t, { effortIdx, setEffortIdx }) => (
      <div className="w-full h-full bg-[#141518] flex flex-col items-center justify-center gap-3 p-4">
        <GlassCard radius={999} className="px-2 py-1.5 flex items-center gap-1">
          {EFFORT_LEVELS.map((lvl, idx) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setEffortIdx(idx)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                effortIdx === idx
                  ? 'bg-white text-[#111318] shadow'
                  : 'text-[#8890A0] hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </GlassCard>
        <span className="text-[11.5px] text-[#7D8594]">нажмите уровень для проверки</span>
      </div>
    ),
  },
  {
    id: 'checklist-card',
    name: 'ChecklistCard',
    title: 'Чек-лист с зелёными галочками',
    group: 'cards',
    theme: 'dark',
    description: 'Стеклянная карточка решений с поочерёдным появлением векторных галочек.',
    snippet: `<GlassCard radius={22} className="p-5 space-y-4">...<GreenCheckIcon size={24} /></GlassCard>`,
    renderPreview: (t) => {
      const stage = Math.floor((t * 1.1) % 4);
      const rows = ['что делаем', 'ограничения', 'тесты пройдены'];
      return (
        <div className="w-full h-full bg-[#141518] flex items-center justify-center p-4">
          <GlassCard radius={18} className="w-full max-w-[250px] p-3.5 space-y-2.5">
            {rows.map((r, i) => (
              <div key={r} className="flex items-center justify-between text-[13px] text-[#E5E9F0]">
                <span>{r}</span>
                {i < stage ? (
                  <GreenCheckIcon size={18} />
                ) : (
                  <span className="w-[18px] h-[18px] rounded-full border border-white/20" />
                )}
              </div>
            ))}
          </GlassCard>
        </div>
      );
    },
  },
  {
    id: 'before-after-bars',
    name: 'BeforeAfterComparison',
    title: 'Сравнение «было / стало»',
    group: 'cards',
    theme: 'dark',
    description: 'Горизонтальный график ускорения или экономии токенов с анимированным сжатием.',
    snippet: `<ProgressTrack percent={92} tone="orange" /> <ProgressTrack percent={20} tone="white" />`,
    renderPreview: (t) => {
      const p = (Math.sin(t * 1.5) + 1) / 2;
      return (
        <div className="w-full h-full bg-[#141518] flex items-center justify-center p-4">
          <GlassCard radius={18} className="w-full max-w-[256px] p-4 space-y-3">
            <div>
              <div className="flex justify-between text-[11.5px] mb-1">
                <span className="text-[#8E95A3]">было</span>
                <span className="font-mono text-[#ED8839]">45 мин</span>
              </div>
              <ProgressTrack percent={92} tone="orange" height={8} />
            </div>
            <div>
              <div className="flex justify-between text-[11.5px] mb-1">
                <span className="text-white font-semibold">стало</span>
                <span className="font-mono text-[#76C88C]">15 мин (3×)</span>
              </div>
              <ProgressTrack percent={22 + p * 18} tone="white" height={8} />
            </div>
          </GlassCard>
        </div>
      );
    },
  },
  {
    id: 'sticky-rules-card',
    name: 'StickyRuleNotes',
    title: 'Карточка ответа + стикеры с замками',
    group: 'cards',
    theme: 'light',
    description: 'Редакционная карточка с зачёркнутым тезисом и наклонными жёлтыми стикерами.',
    snippet: `<div className="mg-light-card rounded-[20px] p-5"><ClaudeStarburstGlyph size={22} /> ...</div>`,
    renderPreview: () => (
      <div className="w-full h-full bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="w-full max-w-[258px] rounded-[18px] mg-light-card p-3.5">
          <div className="flex items-center gap-2 pb-2 mb-2.5 border-b border-slate-100">
            <ClaudeStarburstGlyph size={18} />
            <span className="text-[12.5px] font-bold text-[#111318]">Ответ Anthropic</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[-3, 0, 3].map((rot, idx) => (
              <div
                key={idx}
                style={{ transform: `rotate(${rot}deg)` }}
                className="py-2 rounded-[8px] bg-[#FFF2B2] flex flex-col items-center gap-1 text-[10px] font-bold text-[#111318] shadow-sm"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11" stroke="#111318" strokeWidth="2.5" />
                  <rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="#111318" />
                </svg>
                <span>правило {idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'status-indicator-row',
    name: 'StatusIndicator',
    title: 'Индикаторы состояния и матричный спиннер',
    group: 'cards',
    theme: 'dark',
    description: 'Коралловый/зелёный статус + фирменный 4×4 пиксельный спиннер Claude Code.',
    snippet: `<MatrixSpinner time={t} size={26} /> <StatusIndicator label="в норме" color="green" />`,
    renderPreview: (t) => (
      <div className="w-full h-full bg-[#141518] flex flex-col items-center justify-center gap-3 p-4">
        <GlassCard radius={16} className="px-4 py-2.5 flex items-center gap-3">
          <MatrixSpinner time={t} size={22} />
          <span className="text-[13px] font-medium text-[#E5E9F0]">Агент думает…</span>
        </GlassCard>
        <div className="flex items-center gap-5 scale-[0.82]">
          <StatusIndicator label="впустую" color="coral" />
          <StatusIndicator label="в норме" color="green" />
        </div>
      </div>
    ),
  },
  {
    id: 'mac-terminal-scanner',
    name: 'MacTerminalScanner',
    title: 'Терминал macOS + сканирующая лупа',
    group: 'code',
    theme: 'both',
    description: 'Тёмное окно терминала с цветными строками кода и плавной орбитой сканера.',
    snippet: `<div className="rounded-[18px] bg-[#14161B] p-5">...</div>`,
    renderPreview: (t) => {
      const lx = 46 + ((Math.sin(t * 1.4) + 1) / 2) * 140;
      const ly = 44 + Math.cos(t * 1.8) * 18;
      return (
        <div className="w-full h-full bg-white flex items-center justify-center p-4">
          <div className="relative w-full max-w-[240px] rounded-[14px] bg-[#14161B] p-3.5 shadow-xl">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
              <span className="ml-auto mr-auto text-[9px] font-mono text-white/50">
                claude-code
              </span>
            </div>
            <div className="space-y-2">
              {[
                ['#F59E0B', '#38BDF8', '#C084FC'],
                ['#4ADE80', '#EF4444', '#60A5FA'],
                ['#C084FC', '#FBBF24', '#38BDF8'],
                ['#34D399', '#F472B6', '#60A5FA'],
              ].map((cols, idx) => (
                <div key={idx} className="flex gap-1.5">
                  {cols.map((c, j) => (
                    <span
                      key={j}
                      style={{ width: 28 + ((idx * 17 + j * 23) % 44), backgroundColor: c }}
                      className="h-[5px] rounded-full"
                    />
                  ))}
                </div>
              ))}
            </div>
            <div
              style={{ left: lx, top: ly, transform: 'translate(-50%, -50%)' }}
              className="absolute w-10 h-10 rounded-full border-[3px] border-white bg-[#1D63ED]/20 flex items-center justify-center shadow-lg pointer-events-none"
            >
              <NeonSparkleIcon size={16} />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'pr-diff-review',
    name: 'PullRequestDiffCard',
    title: 'Карточка PR Diff + бейджи моделей',
    group: 'code',
    theme: 'dark',
    description: 'Зелёные/красные diff-строки с бейджами независимого двойного ревью.',
    snippet: `<PullRequestDiffCard pr="PR #128" additions={[...]} deletions={[...]} />`,
    renderPreview: () => (
      <div className="w-full h-full bg-gradient-to-b from-[#0E74E8] to-[#051C3E] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-[260px] rounded-[14px] bg-[#14161B] border border-white/15 p-3 font-mono text-[10.5px] space-y-1.5 shadow-xl">
          <div className="flex items-center justify-between text-white/50 text-[9.5px] mb-1">
            <span>PR #128 · diff</span>
            <span className="inline-flex items-center gap-1">
              <ClaudeStarburstGlyph size={12} />
              <NeonSparkleIcon size={12} />
            </span>
          </div>
          <div className="px-2 py-1 rounded bg-[#22C55E]/15 text-[#4ADE80]">
            + cache embeddings once
          </div>
          <div className="px-2 py-1 rounded bg-[#EF4444]/15 text-[#F87171]">
            - recompute every step
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'commit-heatmap-matrix',
    name: 'CommitHeatmapMatrix',
    title: 'Тепловая матрица коммитов',
    group: 'code',
    theme: 'dark',
    description: 'Сетка коммитов с подсветкой аномалий (#EF4444) для аудита репозитория.',
    snippet: `<CommitHeatmap total={413} flagged={142} />`,
    renderPreview: (t) => {
      const sweep = Math.floor((t * 18) % 84);
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#0C7C99] to-[#042330] flex flex-col items-center justify-center gap-2.5 p-4">
          <div className="grid grid-cols-12 gap-[3px]">
            {Array.from({ length: 72 }).map((_, i) => {
              const isRed = (i * 7 + 3) % 11 < 4 && i <= sweep;
              return (
                <span
                  key={i}
                  className="w-[10px] h-[10px] rounded-[2px]"
                  style={{
                    backgroundColor: isRed
                      ? '#EF4444'
                      : i <= sweep
                        ? 'rgba(255,255,255,0.85)'
                        : 'rgba(255,255,255,0.16)',
                  }}
                />
              );
            })}
          </div>
          <span className="px-3 py-0.5 rounded-full bg-white text-[#EF4444] text-[11px] font-bold shadow">
            142 с лишними лимитами
          </span>
        </div>
      );
    },
  },
  {
    id: 'command-chip-pill',
    name: 'CommandPillChip',
    title: 'Командный чип / файл-харнесс',
    group: 'code',
    theme: 'dark',
    description: 'Компактные стеклянные плашки для команд (`/effort high`, `AGENTS.md`).',
    snippet: `<GlassCard radius={999} className="px-4 py-2 flex items-center gap-2"><ClaudeStarburstIcon size={22} /><span>/effort high</span></GlassCard>`,
    renderPreview: () => (
      <div className="w-full h-full bg-[#141518] flex flex-col items-center justify-center gap-2.5 p-4">
        <GlassCard radius={999} className="px-4 py-2 flex items-center gap-2.5">
          <ClaudeStarburstIcon size={20} />
          <span className="font-mono text-[13px] text-[#F5F7FA]">/effort high</span>
        </GlassCard>
        <GlassCard radius={14} className="px-4 py-2 flex items-center gap-2.5">
          <MarkdownMiniBadge size={18} />
          <span className="font-mono text-[12.5px] text-[#D7DFEB]">AGENTS.md</span>
          <Terminal size={13} className="text-[#7D8594]" />
        </GlassCard>
      </div>
    ),
  },
  {
    id: 'folder-laser-scan',
    name: 'FolderLaserScanStrip',
    title: 'Папки проектов + лазерный сканер',
    group: 'code',
    theme: 'light',
    description: 'Три карточки репозиториев с 3D папками под проходящим голубым лазерным лучом.',
    snippet: `<FolderLaserScanStrip folders={['team-a/app', 'team-b/ml', 'team-c/game']} t={lt} />`,
    renderPreview: (t) => {
      const x = ((t * 75) % 250) - 10;
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#0E74E8] to-[#051B3E] flex items-center justify-center p-4">
          <div className="relative flex items-center gap-2.5">
            {['app', 'ml', 'game'].map((f) => (
              <div
                key={f}
                className="w-[70px] h-[68px] rounded-[12px] bg-white shadow-lg flex flex-col items-center justify-center gap-1"
              >
                <BlueFolderIcon size={28} />
                <span className="font-mono text-[9.5px] font-bold text-[#1E293B]">{f}</span>
              </div>
            ))}
            <div
              style={{ left: x }}
              className="absolute -top-3 -bottom-3 w-[3px] bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]"
            />
          </div>
        </div>
      );
    },
  },
  {
    id: 'aurora-dome-surface',
    name: 'AuroraDome',
    title: 'Светящаяся плазменная дуга (3 тона)',
    group: 'surfaces',
    theme: 'light',
    description: 'Фирменный купол из Video 2 с каустикой: переключение blue / violet / teal.',
    snippet: `<AuroraDome tone="blue" t={t} heightPct={55}>{children}</AuroraDome>`,
    renderPreview: (t, { auroraTone, setAuroraTone }) => (
      <div className="relative w-full h-full bg-white overflow-hidden">
        <div className="pt-3 flex items-center justify-center gap-1.5 relative z-20">
          {(['blue', 'violet', 'teal'] as AuroraTone[]).map((tone) => (
            <button
              key={tone}
              type="button"
              onClick={() => setAuroraTone(tone)}
              className={`px-2 py-0.5 rounded text-[10.5px] font-semibold cursor-pointer transition-colors ${
                auroraTone === tone
                  ? 'bg-[#111318] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tone}
            </button>
          ))}
        </div>
        <AuroraDome tone={auroraTone} t={t} heightPct={64}>
          <span className="text-[12px] font-semibold text-white/90">120 fps plasma dome</span>
        </AuroraDome>
      </div>
    ),
  },
  {
    id: 'pixel-mascot-deck',
    name: 'PixelMascot',
    title: 'Пиксельный маскот Clawd (7 поз)',
    group: 'surfaces',
    theme: 'dark',
    description:
      'Все 7 анимационных состояний агента: laptop, thinking, magnifier, checker, visor, question, wrench.',
    snippet: `<PixelMascot variant="laptop" time={t} size={120} />`,
    renderPreview: (t, { mascotIdx, setMascotIdx }) => {
      const current = MASCOT_VARIANTS[mascotIdx];
      return (
        <div className="w-full h-full bg-[#141518] flex flex-col items-center justify-center gap-3 p-3">
          <div className="flex items-center gap-4">
            <PixelMascot variant={current} time={t} size={74} />
            <div className="w-12 h-12 rounded-[14px] bg-white flex items-center justify-center shadow">
              <ClawdFlatIcon size={30} />
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-1">
            {MASCOT_VARIANTS.map((v, i) => (
              <button
                key={v}
                type="button"
                onClick={() => setMascotIdx(i)}
                className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono cursor-pointer ${
                  i === mascotIdx
                    ? 'bg-[#ED8839] text-[#111318] font-bold'
                    : 'bg-white/[0.06] text-[#8E95A3]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'gpu-waveform-monitor',
    name: 'GpuWaveformMonitor',
    title: 'Монитор GPU: 6-лопастные кулеры + ЭКГ',
    group: 'surfaces',
    theme: 'dark',
    description: 'Вращающиеся 6-лопастные вентиляторы видеокарт и зелёный график загрузки.',
    snippet: `<GpuWaveformMonitor idlePct={74} t={t} />`,
    renderPreview: (t) => {
      const rot = t * 180;
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#0E8AA8] to-[#042433] flex flex-col items-center justify-center gap-2.5 p-4">
          <div className="w-[126px] h-[56px] rounded-[10px] bg-[#14171D] border border-white/15 flex items-center justify-center gap-4 shadow-lg">
            {[0, 1].map((f) => (
              <div
                key={f}
                className="w-[34px] h-[34px] rounded-full border border-white/25 bg-[#1B2028] flex items-center justify-center"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 36 36"
                  style={{ transform: `rotate(${rot}deg)` }}
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M 18 18 C 15 11, 17 5, 22 4 C 23 10, 21 15, 18 18 Z"
                      fill="rgba(255,255,255,0.52)"
                      transform={`rotate(${deg} 18 18)`}
                    />
                  ))}
                  <circle cx="18" cy="18" r="4" fill="#3B4252" />
                </svg>
              </div>
            ))}
          </div>
          <div className="w-full max-w-[220px] h-[34px] rounded bg-white/10 border border-white/15 px-1.5 py-1">
            <svg viewBox="0 0 220 26" className="w-full h-full" fill="none">
              <path
                d="M 0 22 H 55 L 60 4 L 66 22 H 130 L 136 5 L 143 22 H 220"
                stroke="#4ADE80"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      );
    },
  },
  {
    id: 'telegram-outro-cta',
    name: 'TelegramChannelOutro',
    title: 'Финал-подписка на Telegram-канал',
    group: 'surfaces',
    theme: 'light',
    description: 'Аватар с белым кольцом, официальный бейдж Telegram и кнопка подписки.',
    snippet: `<TelegramChannelOutro avatarSrc={AVATAR} name="Алексеев | ИИ-дирижер" handle="@alekseev_ai_products" />`,
    renderPreview: () => (
      <div className="w-full h-full bg-gradient-to-b from-[#137EF2] to-[#051B3E] flex flex-col items-center justify-center gap-2 p-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-lg">
            <img
              src={ALEKSEEV_AVATAR_SRC}
              alt="Telegram avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 rounded-full ring-2 ring-white">
            <TelegramPlaneIcon size={18} />
          </div>
        </div>
        <div className="text-[12px] font-bold text-white">Алексеев | ИИ-дирижер</div>
        <div className="px-3.5 py-1 rounded-full bg-white text-[#111318] text-[10.5px] font-bold inline-flex items-center gap-1.5 shadow">
          <Eye size={11} className="text-[#1D63ED]" />
          <span>Подписаться</span>
        </div>
      </div>
    ),
  },
  {
    id: 'leader-quote-card',
    name: 'LeaderQuoteCard',
    title: 'Карточка цитаты IT-лидера (с фото)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Редакционная карточка цитаты с реальным портретом Wikimedia, ролью и быстрым переключением спикера.',
    snippet: `<LeaderQuoteCard avatar="/assets/leaders/sam-altman.jpg" name="Сэм Альтман" role="CEO, OpenAI" quote="«Агенты становятся автономными инженерами.»" />`,
    renderPreview: (_t, { quoteLeaderIdx, setQuoteLeaderIdx }) => {
      const preset = QUOTE_PRESETS[quoteLeaderIdx % QUOTE_PRESETS.length];
      const leader = TECH_LEADERS.find((l) => l.slug === preset.slug) ?? TECH_LEADERS[0];
      return (
        <div className="w-full h-full bg-[#111319] flex flex-col items-center justify-center gap-2.5 p-3.5">
          <div className="w-full max-w-[278px] rounded-[16px] bg-[#171b24] border border-white/[0.12] p-3 shadow-xl">
            <div className="flex items-center gap-2.5 mb-2">
              <img
                src={leader.imageSrc}
                alt={leader.name}
                className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#ED8839] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[12.5px] font-bold text-[#F5F7FA] truncate">
                  {leader.ruName}
                </div>
                <div className="text-[10px] text-[#8E95A3] truncate">{leader.role}</div>
              </div>
            </div>
            <p className="text-[11.5px] leading-[1.35] text-[#E5E9F0] font-medium">
              {preset.quote}
            </p>
          </div>
          <div className="flex items-center gap-1">
            {QUOTE_PRESETS.map((q, idx) => (
              <button
                key={q.slug}
                type="button"
                onClick={() => setQuoteLeaderIdx(idx)}
                className={`px-2 py-0.5 rounded text-[9.5px] font-semibold cursor-pointer transition-colors ${
                  quoteLeaderIdx === idx
                    ? 'bg-[#ED8839] text-[#111317]'
                    : 'bg-white/[0.06] text-[#8E95A3] hover:text-white'
                }`}
              >
                {q.slug.split('-')[1]}
              </button>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'vs-battle-split',
    name: 'VsBattleSplit',
    title: 'Экран сравнения «VS Battle Split»',
    group: 'graphics',
    theme: 'dark',
    description:
      'Динамический сплит-кадр противостояния моделей/инструментов с пульсирующим швом VS.',
    snippet: `<VsBattleSplit left={{ name: 'Claude', icon: '/assets/lobe-icons/claude-color.svg' }} right={{ name: 'Codex', icon: '/assets/lobe-icons/codex-color.svg' }} />`,
    renderPreview: (t, { vsPairIdx, setVsPairIdx }) => {
      const pair = VS_PAIRS[vsPairIdx % VS_PAIRS.length];
      const pulse = 1 + Math.sin(t * 4.5) * 0.06;
      return (
        <div className="relative w-full h-full bg-[#0e1016] overflow-hidden flex flex-col">
          <div className="flex-1 grid grid-cols-2 relative">
            <div className="flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#ED8839]/20 via-[#151822] to-[#111319] border-r border-white/[0.1]">
              <img
                src={pair.left.src}
                alt={pair.left.name}
                className={`w-10 h-10 object-contain ${pair.left.mono ? 'brightness-0 invert' : ''}`}
              />
              <span className="text-[12px] font-bold text-[#F5F7FA]">{pair.left.name}</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 bg-gradient-to-bl from-[#1D63ED]/25 via-[#131722] to-[#111319]">
              <img
                src={pair.right.src}
                alt={pair.right.name}
                className={`w-10 h-10 object-contain ${pair.right.mono ? 'brightness-0 invert' : ''}`}
              />
              <span className="text-[12px] font-bold text-[#F5F7FA]">{pair.right.name}</span>
            </div>
            <div
              style={{ transform: `translate(-50%, -50%) scale(${pulse.toFixed(3)})` }}
              className="absolute left-1/2 top-1/2 w-9 h-9 rounded-full bg-[#111318] border-2 border-[#ED8839] text-[#F5F7FA] text-[11px] font-black flex items-center justify-center shadow-[0_0_24px_rgba(237,136,57,0.55)]"
            >
              VS
            </div>
          </div>
          <div className="py-1.5 bg-[#0c0e13] border-t border-white/[0.07] flex items-center justify-center gap-1.5">
            {['Claude vs Codex', 'DeepSeek vs OpenAI'].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => setVsPairIdx(idx)}
                className={`px-2 py-0.5 rounded text-[9.5px] font-semibold cursor-pointer ${
                  vsPairIdx === idx ? 'bg-white text-[#111318]' : 'text-[#8E95A3] hover:text-white'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'kinetic-callout-arrow',
    name: 'KineticCalloutArrow',
    title: 'Рисованная стрелка и маркер-выделение',
    group: 'graphics',
    theme: 'light',
    description:
      'Анимированная SVG-стрелка с отрисовкой stroke-dashoffset и обводкой важного тезиса.',
    snippet: `<KineticCalloutArrow label="главный инсайт" progress={p} color="#EF4444" />`,
    renderPreview: (t) => {
      const cycle = (t % 2.8) / 2.8;
      const draw = Math.min(1, cycle * 1.45);
      const dashOffset = (1 - draw) * 180;
      const ringOffset = (1 - Math.max(0, (cycle - 0.2) * 1.4)) * 220;
      return (
        <div className="w-full h-full bg-[#F8FAFC] flex flex-col items-center justify-center p-4 relative overflow-hidden">
          <div className="relative flex flex-col items-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#EF4444] mb-1">
              сюда смотрим
            </span>
            <svg width="180" height="44" viewBox="0 0 180 44" fill="none" className="-mb-1">
              <path
                d="M 22 6 C 64 2, 106 8, 126 36"
                stroke="#EF4444"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="180"
                strokeDashoffset={dashOffset}
              />
              <path
                d="M 116 32 L 128 38 L 131 24"
                stroke="#EF4444"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={draw > 0.72 ? 1 : 0}
              />
            </svg>
            <div className="relative px-4 py-1.5">
              <span className="text-[19px] font-extrabold text-[#111318] tracking-tight">
                −70% токенов
              </span>
              <svg
                viewBox="0 0 176 46"
                className="absolute inset-0 w-full h-full pointer-events-none"
                fill="none"
              >
                <ellipse
                  cx="88"
                  cy="23"
                  rx="82"
                  ry="18"
                  stroke="#1D63ED"
                  strokeWidth="2.8"
                  strokeDasharray="220"
                  strokeDashoffset={Math.max(0, ringOffset)}
                />
              </svg>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'breaking-news-ticker',
    name: 'BreakingNewsTicker',
    title: 'Нижняя титр-плашка новостей (Lower Third)',
    group: 'graphics',
    theme: 'dark',
    description: 'Эфирная новостная плашка с индикатором LIVE и плавной бегущей строкой 120 fps.',
    snippet: `<BreakingNewsTicker badge="СРОЧНО" headline="Вышел Claude 4 + MCP 2.0" ticker="OPENAI · ANTHROPIC · NVIDIA" />`,
    renderPreview: (t) => {
      const shift = (t * 48) % 240;
      const pulse = 0.45 + ((Math.sin(t * 5) + 1) / 2) * 0.55;
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#161923] to-[#0d0f15] flex flex-col justify-end p-3.5">
          <div className="rounded-[12px] overflow-hidden border border-white/[0.12] shadow-2xl">
            <div className="bg-[#181c26] px-3 py-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#EF4444] text-white text-[9.5px] font-black tracking-wider shrink-0">
                <span style={{ opacity: pulse }} className="w-1.5 h-1.5 rounded-full bg-white" />
                LIVE
              </span>
              <span className="text-[12px] font-bold text-[#F5F7FA] truncate">
                AI-агенты заменили ручной аудит PR
              </span>
            </div>
            <div className="bg-[#ED8839] text-[#111317] text-[10px] font-extrabold py-1 overflow-hidden whitespace-nowrap">
              <div style={{ transform: `translateX(-${shift}px)` }} className="inline-block">
                ANTHROPIC · OPENAI · GOOGLE DEEPMIND · NVIDIA · TELEGRAM · VK · ANTHROPIC · OPENAI ·
                GOOGLE DEEPMIND ·
              </div>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'node-data-flow',
    name: 'NodeDataFlow',
    title: 'Схема потоков данных (Agent Pipeline)',
    group: 'graphics',
    theme: 'dark',
    description: 'Узлы пайплайна с движущимися светящимися импульсами по SVG-кривым Безье.',
    snippet: `<NodeDataFlow nodes={['Prompt', 'Claude', 'MCP', 'Prod']} t={lt} />`,
    renderPreview: (t) => {
      const dash = -(t * 42);
      return (
        <div className="w-full h-full bg-[#111318] mg-stage-grid flex flex-col items-center justify-center p-4">
          <div className="relative w-full max-w-[276px] h-[96px] flex items-center justify-between">
            <svg
              viewBox="0 0 276 96"
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
            >
              <path
                d="M 46 48 C 76 48, 80 24, 114 24"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
              />
              <path
                d="M 46 48 C 76 48, 80 24, 114 24"
                stroke="#ED8839"
                strokeWidth="2.5"
                strokeDasharray="10 22"
                strokeDashoffset={dash}
              />
              <path
                d="M 46 48 C 76 48, 80 72, 114 72"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
              />
              <path
                d="M 46 48 C 76 48, 80 72, 114 72"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeDasharray="10 22"
                strokeDashoffset={dash}
              />
              <path
                d="M 164 24 C 196 24, 198 48, 226 48"
                stroke="#76C88C"
                strokeWidth="2.2"
                strokeDasharray="10 22"
                strokeDashoffset={dash}
              />
              <path
                d="M 164 72 C 196 72, 198 48, 226 48"
                stroke="#76C88C"
                strokeWidth="2.2"
                strokeDasharray="10 22"
                strokeDashoffset={dash}
              />
            </svg>
            <div className="relative z-10 px-2.5 py-2 rounded-xl bg-[#181c26] border border-white/15 text-[10.5px] font-bold text-white shadow">
              Prompt
            </div>
            <div className="relative z-10 flex flex-col gap-3">
              <div className="px-2.5 py-1.5 rounded-xl bg-[#181c26] border border-[#ED8839]/50 flex items-center gap-1.5 text-[10px] font-bold text-white">
                <img
                  src="/assets/lobe-icons/claude-color.svg"
                  alt="Claude"
                  className="w-3.5 h-3.5"
                />
                <span>Claude</span>
              </div>
              <div className="px-2.5 py-1.5 rounded-xl bg-[#181c26] border border-[#38BDF8]/50 flex items-center gap-1.5 text-[10px] font-bold text-white">
                <img
                  src="/assets/lobe-icons/mcp.svg"
                  alt="MCP"
                  className="w-3.5 h-3.5 brightness-0 invert"
                />
                <span>MCP</span>
              </div>
            </div>
            <div className="relative z-10 px-2.5 py-2 rounded-xl bg-[#16271d] border border-[#4ADE80]/45 text-[10.5px] font-bold text-[#76C88C] shadow">
              Deploy
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'notification-pop-stack',
    name: 'NotificationPopStack',
    title: 'Стек push-уведомлений (TG / Slack / Discord)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Всплывающие стеклянные нотификации мессенджеров с каскадным входом для интро-хуков.',
    snippet: `<NotificationPopStack items={[{ app: 'telegram', title: 'Новый релиз', body: 'Вышла модель 120fps' }]} />`,
    renderPreview: (t) => {
      const cycle = t % 3.6;
      const items = [
        {
          icon: '/assets/social-icons/telegram-color.svg',
          app: 'Telegram',
          text: 'Новый патч Claude Code +40% скорости',
          delay: 0.1,
        },
        {
          icon: '/assets/social-icons/slack-color.svg',
          app: 'Slack',
          text: 'PR #418 одобрен двумя AI-ревьюерами',
          delay: 0.55,
        },
        {
          icon: '/assets/social-icons/discord-color.svg',
          app: 'Discord',
          text: 'Билд прошёл 120fps тест без ошибок',
          delay: 1.0,
        },
      ];
      return (
        <div className="w-full h-full bg-[#12141a] flex flex-col items-center justify-center gap-2 p-3.5">
          {items.map((n) => {
            const p = Math.min(1, Math.max(0, (cycle - n.delay) / 0.35));
            return (
              <div
                key={n.app}
                style={{
                  opacity: p,
                  transform: `translateY(${(1 - p) * 10}px) scale(${(0.95 + p * 0.05).toFixed(3)})`,
                }}
                className="w-full max-w-[266px] rounded-[12px] bg-[#1a1f2b]/95 border border-white/[0.11] px-2.5 py-2 flex items-center gap-2.5 shadow-lg"
              >
                <img src={n.icon} alt={n.app} className="w-5 h-5 object-contain shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#F5F7FA]">{n.app}</span>
                    <span className="text-[#788090]">сейчас</span>
                  </div>
                  <div className="text-[10.5px] text-[#AEB6C4] truncate">{n.text}</div>
                </div>
              </div>
            );
          })}
        </div>
      );
    },
  },
  {
    id: 'social-post-embed',
    name: 'SocialPostEmbed',
    title: 'Карточка поста X / соцсети (с галочкой)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Официальный макет твита/поста с портретом автора, логотипом X и метриками охватов.',
    snippet: `<SocialPostEmbed avatar="/assets/leaders/andrej-karpathy.png" name="Andrej Karpathy" handle="@karpathy" body="..." />`,
    renderPreview: () => {
      const karpathy = TECH_LEADERS.find((l) => l.slug === 'andrej-karpathy') ?? TECH_LEADERS[0];
      return (
        <div className="w-full h-full bg-[#0d1016] flex items-center justify-center p-3.5">
          <div className="w-full max-w-[274px] rounded-[16px] bg-[#151922] border border-white/[0.12] p-3.5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={karpathy.imageSrc}
                  alt={karpathy.name}
                  className="w-8 h-8 rounded-full object-cover object-top shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[11.5px] font-bold text-[#F5F7FA] flex items-center gap-1 truncate">
                    <span>Andrej Karpathy</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#1D9BF0] text-white text-[8px] inline-flex items-center justify-center shrink-0">
                      ✓
                    </span>
                  </div>
                  <div className="text-[9.5px] text-[#7E8798]">@karpathy</div>
                </div>
              </div>
              <img
                src="/assets/social-icons/x-official.svg"
                alt="X"
                className="w-3.5 h-3.5 brightness-0 invert opacity-80 shrink-0"
              />
            </div>
            <p className="text-[11px] leading-[1.4] text-[#E5E9F0]">
              Новый слой программирования — оркестрация агентов и проверка спецификаций.
            </p>
            <div className="mt-2.5 pt-2 border-t border-white/[0.07] flex items-center gap-4 text-[10px] font-mono text-[#8E95A3]">
              <span>14.2K Reposts</span>
              <span>89.4K Likes</span>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'cursor-click-shortcut',
    name: 'CursorClickShortcut',
    title: 'Клик курсора macOS + риппл + хоткей ⌘K',
    group: 'graphics',
    theme: 'dark',
    description:
      'Анимация наведения и клика курсора по CTA-кнопке с расходящимся импульсом и клавишами.',
    snippet: `<CursorClickShortcut cta="Run Agent" hotkey="⌘K" t={lt} />`,
    renderPreview: (t) => {
      const cycle = t % 2.4;
      const move = Math.min(1, cycle / 0.8);
      const clicked = cycle >= 0.95 && cycle <= 1.2;
      const rippleP = Math.max(0, Math.min(1, (cycle - 0.95) / 0.75));
      const cx = 190 - move * 62;
      const cy = 132 - move * 42;
      return (
        <div className="relative w-full h-full bg-[#13151b] flex flex-col items-center justify-center gap-3 p-4 overflow-hidden">
          <div
            style={{ transform: `scale(${clicked ? 0.94 : 1})` }}
            className="relative px-4 py-2 rounded-xl bg-[#ED8839] text-[#111317] text-[12.5px] font-extrabold shadow-[0_10px_28px_rgba(237,136,57,0.35)] transition-transform"
          >
            Запустить агента
            {rippleP > 0 && rippleP < 1 && (
              <span
                style={{
                  transform: `translate(-50%, -50%) scale(${(0.5 + rippleP * 2.1).toFixed(2)})`,
                  opacity: 1 - rippleP,
                }}
                className="absolute left-1/2 top-1/2 w-10 h-10 rounded-full border-2 border-white pointer-events-none"
              />
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {['⌘', 'K'].map((k) => (
              <kbd
                key={k}
                className="px-2 py-0.5 rounded-md bg-[#1d222e] border border-white/15 border-b-2 text-[11px] font-mono text-[#E5E9F0]"
              >
                {k}
              </kbd>
            ))}
            <span className="text-[10.5px] text-[#7E8798] ml-1">быстрая команда</span>
          </div>
          <svg
            width="20"
            height="22"
            viewBox="0 0 20 22"
            style={{ left: cx, top: cy }}
            className="absolute pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.65)]"
          >
            <path
              d="M2 1.5L17 11.2L10.4 12.6L7.4 19.2L2 1.5Z"
              fill="#FFFFFF"
              stroke="#111318"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    },
  },
  {
    id: 'voiceover-waveform',
    name: 'VoiceoverWaveform',
    title: 'Аудио-волна озвучки и таймкод (120 fps)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Живой 24-полосный спектр для закадрового голоса, подкастов и подсвеченных реплик.',
    snippet: `<VoiceoverWaveform t={lt} speaker="Озвучка · RU" active />`,
    renderPreview: (t) => {
      const secs = Math.floor(t % 60);
      const ms = Math.floor((t % 1) * 100);
      const tc = `00:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
      return (
        <div className="w-full h-full bg-[#11131a] flex flex-col items-center justify-center gap-3 p-4">
          <div className="w-full max-w-[266px] rounded-[16px] bg-[#171b24] border border-white/[0.1] px-4 py-3.5">
            <div className="flex items-center justify-between text-[10.5px] mb-3">
              <span className="font-bold text-[#F5F7FA]">Озвучка · Master Bus</span>
              <span className="font-mono text-[#ED8839] tabular-nums">{tc}</span>
            </div>
            <div className="h-[54px] flex items-center justify-between gap-[3px]">
              {Array.from({ length: 24 }).map((_, i) => {
                const wave =
                  0.22 +
                  Math.abs(Math.sin(t * 4.4 + i * 0.45)) * 0.52 +
                  Math.abs(Math.cos(t * 2.7 - i * 0.25)) * 0.26;
                const h = Math.round(Math.min(1, wave) * 48);
                return (
                  <span
                    key={i}
                    style={{ height: h }}
                    className={`w-[5px] rounded-full ${
                      i % 5 === 0 ? 'bg-[#ED8839]' : 'bg-[#60A5FA]/85'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'benchmark-bar-race',
    name: 'BenchmarkBarRace',
    title: 'График-рейтинг моделей (Benchmark Race)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Анимированный столбчатый рейтинг с официальными SVG-логотипами Claude, OpenAI, Gemini и DeepSeek.',
    snippet: `<BenchmarkBarRace metric="Coding Score" items={[{ name: 'Claude', value: 94 }, ...]} />`,
    renderPreview: (t) => {
      const p = Math.min(1, (t % 3.2) / 1.1);
      const rows = [
        {
          name: 'Claude',
          icon: '/assets/lobe-icons/claude-color.svg',
          mono: false,
          pct: 92,
          color: '#ED8839',
        },
        {
          name: 'OpenAI',
          icon: '/assets/lobe-icons/openai.svg',
          mono: true,
          pct: 86,
          color: '#E5E9F0',
        },
        {
          name: 'Gemini',
          icon: '/assets/lobe-icons/gemini-color.svg',
          mono: false,
          pct: 83,
          color: '#38BDF8',
        },
        {
          name: 'DeepSeek',
          icon: '/assets/lobe-icons/deepseek-color.svg',
          mono: false,
          pct: 79,
          color: '#818CF8',
        },
      ];
      return (
        <div className="w-full h-full bg-[#12141a] flex items-center justify-center p-3.5">
          <div className="w-full max-w-[270px] space-y-2">
            {rows.map((r) => (
              <div key={r.name} className="flex items-center gap-2">
                <img
                  src={r.icon}
                  alt={r.name}
                  className={`w-4 h-4 object-contain shrink-0 ${r.mono ? 'brightness-0 invert' : ''}`}
                />
                <span className="w-[58px] text-[10.5px] font-semibold text-[#D8DEE9] truncate">
                  {r.name}
                </span>
                <div className="flex-1 h-[9px] rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    style={{
                      width: `${(r.pct * p).toFixed(1)}%`,
                      backgroundColor: r.color,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
                <span className="w-[28px] text-right font-mono text-[10px] text-[#AEB6C4] tabular-nums">
                  {Math.round(r.pct * p)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'stage-backdrop-presets',
    name: 'StageBackdropPresets',
    title: '4 готовых фона сцены (Backdrop Kit)',
    group: 'graphics',
    theme: 'both',
    description:
      'Набор стандартных подложек 9:16 и 16:9: Dark Grid, Neon Mesh, Warm Ember, Editorial Paper.',
    snippet: `<StageBackdrop preset="neon-mesh" />`,
    renderPreview: (_t, { backdropIdx, setBackdropIdx }) => {
      const active = STAGE_BACKDROPS[backdropIdx % STAGE_BACKDROPS.length];
      const isLight = active.id === 'paper';
      return (
        <div
          className={`w-full h-full ${active.bg} flex flex-col items-center justify-between p-3.5 transition-colors`}
        >
          <div className="mt-4 text-center">
            <div
              className={`text-[15px] font-extrabold tracking-tight ${
                isLight ? 'text-[#111318]' : 'text-[#F5F7FA]'
              }`}
            >
              {active.label}
            </div>
            <div className={`text-[10.5px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-white/60'}`}>
              9:16 · 120 fps background layer
            </div>
          </div>
          <div className="flex items-center gap-1 bg-black/35 backdrop-blur-md p-1 rounded-lg border border-white/10">
            {STAGE_BACKDROPS.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBackdropIdx(idx)}
                className={`px-2 py-0.5 rounded text-[9.5px] font-semibold cursor-pointer ${
                  backdropIdx === idx ? 'bg-white text-[#111318]' : 'text-white/75 hover:text-white'
                }`}
              >
                {b.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'floating-icon-orbit',
    name: 'FloatingIconOrbit',
    title: 'Орбита экосистемы AI-инструментов',
    group: 'graphics',
    theme: 'dark',
    description:
      'Плавное орбитальное вращение 3D-бейджей Claude, Codex, Gemini, Cursor, MCP и Telegram вокруг ядра.',
    snippet: `<FloatingIconOrbit centerIcon="/assets/lobe-icons/claude-color.svg" satellites={[...]} t={lt} />`,
    renderPreview: (t) => {
      const sats = [
        { src: '/assets/lobe-icons/codex-color.svg', mono: false, alt: 'Codex' },
        { src: '/assets/lobe-icons/gemini-color.svg', mono: false, alt: 'Gemini' },
        { src: '/assets/lobe-icons/cursor.svg', mono: true, alt: 'Cursor' },
        { src: '/assets/lobe-icons/mcp.svg', mono: true, alt: 'MCP' },
        { src: '/assets/social-icons/telegram-color.svg', mono: false, alt: 'Telegram' },
      ];
      return (
        <div className="relative w-full h-full bg-[#101218] flex items-center justify-center overflow-hidden">
          <div className="w-[128px] h-[128px] rounded-full border border-dashed border-white/15 relative flex items-center justify-center">
            <div className="w-11 h-11 rounded-2xl bg-[#1b202b] border border-[#ED8839]/60 flex items-center justify-center shadow-[0_0_24px_rgba(237,136,57,0.3)]">
              <img src="/assets/lobe-icons/claude-color.svg" alt="Claude" className="w-6 h-6" />
            </div>
            {sats.map((s, idx) => {
              const angle = t * 0.9 + (idx * Math.PI * 2) / sats.length;
              const x = Math.cos(angle) * 64;
              const y = Math.sin(angle) * 64;
              return (
                <div
                  key={s.alt}
                  style={{
                    transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
                  }}
                  className="absolute w-8 h-8 rounded-xl bg-[#171c26] border border-white/15 flex items-center justify-center shadow-lg"
                >
                  <img
                    src={s.src}
                    alt={s.alt}
                    className={`w-4 h-4 object-contain ${s.mono ? 'brightness-0 invert' : ''}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      );
    },
  },
  ...EXTRA_VIDEO_COMPONENTS.map((ext) => ({
    ...ext,
    renderPreview: (t: number) => ext.renderPreview(t),
  })),
];

const GROUP_TABS: Array<{ id: ComponentGroup; label: string }> = [
  { id: 'all', label: `Все (${STANDARD_COMPONENTS.length})` },
  {
    id: 'devices',
    label: `Устройства и ОС (${STANDARD_COMPONENTS.filter((c) => c.group === 'devices').length})`,
  },
  {
    id: 'graphics',
    label: `Графика и эффекты (${STANDARD_COMPONENTS.filter((c) => c.group === 'graphics').length})`,
  },
  { id: 'typography', label: 'Типографика' },
  { id: 'cards', label: 'Карточки и метрики' },
  { id: 'code', label: 'Код и терминалы' },
  { id: 'surfaces', label: 'Фоны и переходы' },
];

const TOP_COMPONENT_TAGS = getTopComponentTags(12);

export const StandardComponentsKit: React.FC = () => {
  const [group, setGroup] = useState<ComponentGroup>('all');
  const [role, setRole] = useState<SceneRoleId>('all');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState<string>('');
  const [animatePreviews, setAnimatePreviews] = useState<boolean>(true);
  const [clock, setClock] = useState<number>(1.2);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const [auroraTone, setAuroraTone] = useState<AuroraTone>('blue');
  const [activeStep, setActiveStep] = useState<number>(3);
  const [effortIdx, setEffortIdx] = useState<number>(4);
  const [mascotIdx, setMascotIdx] = useState<number>(0);
  const [quoteLeaderIdx, setQuoteLeaderIdx] = useState<number>(0);
  const [vsPairIdx, setVsPairIdx] = useState<number>(0);
  const [backdropIdx, setBackdropIdx] = useState<number>(0);

  useEffect(() => {
    if (!animatePreviews) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setClock((prev) => prev + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animatePreviews]);

  const visible = useMemo(
    () =>
      filterComponentMetadata(STANDARD_COMPONENTS, {
        query,
        group,
        role,
        tag: activeTag,
      }),
    [query, group, role, activeTag],
  );

  const hasFilters = Boolean(query.trim() || group !== 'all' || role !== 'all' || activeTag);

  const triggerCopied = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const handleCopyJsx = (spec: StandardComponentSpec) => {
    void navigator.clipboard?.writeText(spec.snippet).catch(() => {});
    triggerCopied(`jsx:${spec.id}`);
  };

  const handleCopyAgentSpec = (spec: StandardComponentSpec) => {
    const meta = COMPONENT_META_BY_ID[spec.id];
    if (!meta) return;
    void navigator.clipboard?.writeText(buildSingleComponentAgentSpec(meta)).catch(() => {});
    triggerCopied(`spec:${spec.id}`);
  };

  const handleCopyManifest = () => {
    const payload = JSON.stringify(buildAgentComponentManifest(), null, 2);
    void navigator.clipboard?.writeText(payload).catch(() => {});
    triggerCopied('manifest');
  };

  const handleDownloadManifest = () => {
    const payload = JSON.stringify(buildAgentComponentManifest(), null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agent-component-manifest.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetFilters = () => {
    setQuery('');
    setGroup('all');
    setRole('all');
    setActiveTag(null);
  };

  const handleJumpToPair = (pairId: string) => {
    const pairMeta = COMPONENT_META_BY_ID[pairId];
    if (!pairMeta) return;
    setGroup('all');
    setRole('all');
    setActiveTag(null);
    setQuery(pairMeta.name);
    setExpandedIds((prev) => ({ ...prev, [pairId]: true }));
  };

  return (
    <div className="space-y-4">
      {/* Search + Agent Manifest Export + Motion Preview Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737B8C] pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по 49 компонентам: теги (#хук, #сравнение, #код, #linux), роли, props, сценарии..."
            aria-label="Поиск компонентов по тегам и описанию"
            className="w-full h-10 pl-10 pr-9 rounded-xl bg-[#13161d] border border-white/[0.1] focus:border-[#ED8839]/70 focus:outline-none text-sm text-[#F3F5F8] placeholder:text-[#6D7586] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистить поиск компонентов"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#8890A0] hover:text-white hover:bg-white/[0.08] cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={handleCopyManifest}
            className="px-3 py-2 rounded-lg bg-[#151820] hover:bg-[#1c212b] border border-white/[0.09] text-xs font-semibold text-[#E5E9F0] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            {copiedKey === 'manifest' ? (
              <Check size={13} className="text-[#76C88C]" />
            ) : (
              <FileJson size={13} className="text-[#ED8839]" />
            )}
            <span>
              {copiedKey === 'manifest' ? 'JSON скопирован' : 'Копировать манифест (JSON)'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadManifest}
            className="px-3 py-2 rounded-lg bg-[#151820] hover:bg-[#1c212b] border border-white/[0.09] text-xs font-medium text-[#D8DEE9] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Download size={13} />
            <span>Скачать JSON</span>
          </button>

          <button
            type="button"
            onClick={() => setAnimatePreviews((p) => !p)}
            className="px-3 py-2 rounded-lg bg-[#151820] hover:bg-[#1c212b] border border-white/[0.09] text-xs font-medium text-[#D8DEE9] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            {animatePreviews ? <Pause size={13} /> : <Play size={13} />}
            <span>{animatePreviews ? 'Пауза' : 'Анимировать'}</span>
          </button>
        </div>
      </div>

      {/* Group Tabs */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Группы компонентов"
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
                : 'bg-[#151820] text-[#9BA3B2] hover:text-white border border-white/[0.07]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scene Role Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Фильтр по роли в сценарии"
      >
        <span className="text-xs text-[#6F7787] mr-1">Роль в видео:</span>
        {SCENE_ROLE_OPTIONS.map((opt) => {
          const active = role === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => setRole(opt.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-[#111318] font-semibold'
                  : 'bg-[#14171f] text-[#9BA3B2] hover:text-[#F5F7FA] border border-white/[0.06]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Tag Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 text-xs"
        role="group"
        aria-label="Быстрые теги"
      >
        <span className="text-[#6F7787]">Теги агента:</span>
        {TOP_COMPONENT_TAGS.map(({ tag, count }) => {
          const active = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
              className={`font-mono text-[11.5px] transition-colors cursor-pointer ${
                active
                  ? 'text-[#ED8839] font-bold underline underline-offset-4'
                  : 'text-[#8E95A3] hover:text-[#F5F7FA]'
              }`}
            >
              #{tag}
              <span className="text-[#5C6475] ml-0.5">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-xs text-[#7E8798] pt-1">
        <span>
          Найдено{' '}
          <strong className="text-[#D8DEE9] font-mono tabular-nums" data-testid="component-count">
            {visible.length}
          </strong>{' '}
          из{' '}
          <strong className="text-[#D8DEE9] font-mono tabular-nums">
            {STANDARD_COMPONENTS.length}
          </strong>{' '}
          компонентов · манифест доступен в{' '}
          <code className="font-mono text-[#AEB6C4]">/assets/agent-component-manifest.json</code>
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-[#ED8839] hover:text-[#f5a05a] font-medium cursor-pointer shrink-0 ml-3"
          >
            Сбросить фильтры
          </button>
        )}
      </div>

      {/* Component Grid */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#12151c] py-14 px-6 text-center">
          <div className="text-sm font-semibold text-[#E5E9F0]">
            По выбранным фильтрам компоненты не найдены
          </div>
          <p className="text-xs text-[#808899] mt-1.5">
            Попробуйте сбросить роль/тег или ввести запрос на русском или английском (например: хук,
            сравнение, terminal, timeline).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-8">
          {visible.map((spec) => {
            const meta = COMPONENT_META_BY_ID[spec.id];
            const isJsxCopied = copiedKey === `jsx:${spec.id}`;
            const isSpecCopied = copiedKey === `spec:${spec.id}`;
            const isExpanded = Boolean(expandedIds[spec.id]);

            return (
              <article
                key={spec.id}
                data-component-id={spec.id}
                data-agent-role={meta?.role}
                data-agent-tags={meta?.tags.join(',')}
                className="rounded-2xl bg-[#12141a] border border-white/[0.08] overflow-hidden flex flex-col"
              >
                {/* Live 120fps preview box */}
                <div className="h-[196px] w-full overflow-hidden border-b border-white/[0.07] relative">
                  {spec.renderPreview(clock, {
                    auroraTone,
                    setAuroraTone,
                    activeStep,
                    setActiveStep,
                    effortIdx,
                    setEffortIdx,
                    mascotIdx,
                    setMascotIdx,
                    quoteLeaderIdx,
                    setQuoteLeaderIdx,
                    vsPairIdx,
                    setVsPairIdx,
                    backdropIdx,
                    setBackdropIdx,
                  })}
                </div>

                {/* Metadata, Agent Tags & Expandable Spec */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[14.5px] font-bold text-[#F5F7FA] leading-snug">
                          {spec.title}
                        </h3>
                        <span className="font-mono text-[11px] text-[#ED8839] shrink-0 pt-0.5">
                          {spec.name}
                        </span>
                      </div>

                      {/* Clean unboxed metadata strip (no static pills) */}
                      {meta && (
                        <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#838B9A]">
                          <span className="text-[#C7CFDD] font-medium">
                            {SCENE_ROLE_LABELS[meta.role]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {meta.durationSec[0]}–{meta.durationSec[1]}с
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{meta.aspectRatios.join(' / ')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{meta.theme}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-[#9BA3B2] leading-relaxed">{spec.description}</p>

                    {/* Agent usage rule */}
                    {meta && (
                      <p className="text-[11.5px] leading-relaxed text-[#C7CFDD] border-l-2 border-[#ED8839]/60 pl-2.5">
                        <span className="text-[#F5A864] font-semibold">Когда ставить: </span>
                        {meta.whenToUse}
                      </p>
                    )}

                    {/* Interactive clickable #tags */}
                    {meta && (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5">
                        {meta.tags.map((tag) => {
                          const selected = activeTag === tag;
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
                              aria-label={`Фильтровать по тегу ${tag}`}
                              className={`font-mono text-[11px] transition-colors cursor-pointer ${
                                selected
                                  ? 'text-[#ED8839] font-bold underline underline-offset-2'
                                  : 'text-[#6F7889] hover:text-[#D8DEE9]'
                              }`}
                            >
                              #{tag}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Expandable Agent Specification */}
                    {meta && (
                      <div className="pt-1">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => toggleExpanded(spec.id)}
                          className="text-[11.5px] font-semibold text-[#9BA3B2] hover:text-[#F5F7FA] inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                          <span>{isExpanded ? 'Скрыть спеку агента' : 'Спека агента и props'}</span>
                        </button>

                        {isExpanded && (
                          <div className="mt-2.5 pt-2.5 border-t border-white/[0.07] space-y-2.5 text-[11.5px]">
                            <p className="text-[#AEB6C4] leading-relaxed">
                              <span className="text-[#F87171] font-semibold">
                                Не использовать:{' '}
                              </span>
                              {meta.avoidWhen}
                            </p>

                            <div>
                              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#788090] mb-1">
                                Параметры (Props)
                              </div>
                              <ul className="space-y-1">
                                {meta.props.map((prop) => (
                                  <li
                                    key={prop.name}
                                    className="text-[11px] leading-snug text-[#AEB6C4]"
                                  >
                                    <code className="font-mono text-[#F5F7FA]">{prop.name}</code>
                                    {!prop.required && <span className="text-[#6F7787]">?</span>}
                                    <span className="font-mono text-[#7D8594]">
                                      : {prop.type}
                                    </span>{' '}
                                    — {prop.description}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {meta.pairsWith.length > 0 && (
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                                <span className="text-[#788090] font-semibold">Сочетается с:</span>
                                {meta.pairsWith.map((pairId) => {
                                  const pair = COMPONENT_META_BY_ID[pairId];
                                  if (!pair) return null;
                                  return (
                                    <button
                                      key={pairId}
                                      type="button"
                                      onClick={() => handleJumpToPair(pairId)}
                                      className="font-mono text-[#38BDF8] hover:underline cursor-pointer"
                                    >
                                      {pair.name}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            <div className="text-[10.5px] font-mono text-[#6D7586] truncate">
                              id: {meta.id} · {meta.sourceFile}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Footer snippet + JSX & Agent Spec copy actions */}
                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/[0.06]">
                    <span className="text-[11px] text-[#6F7787] font-mono truncate">
                      {spec.snippet}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyAgentSpec(spec)}
                        aria-label={`Копировать спецификацию агента для ${spec.name}`}
                        className="px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-semibold text-[#D8DEE9] inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {isSpecCopied ? (
                          <Check size={12} className="text-[#76C88C]" />
                        ) : (
                          <FileJson size={12} className="text-[#ED8839]" />
                        )}
                        <span>{isSpecCopied ? 'Скопировано' : 'Спека'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyJsx(spec)}
                        aria-label={`Копировать JSX для ${spec.name}`}
                        className="px-2.5 py-1 rounded-md bg-[#ED8839] hover:bg-[#f2954b] text-[11px] font-bold text-[#111317] inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {isJsxCopied ? <Check size={12} /> : <Copy size={12} />}
                        <span>{isJsxCopied ? 'Скопировано' : 'JSX'}</span>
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
