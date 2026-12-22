import React from 'react';
import { TECH_LEADERS } from '../../library/techLeadersData';

export type ComponentGroup =
  'all' | 'devices' | 'graphics' | 'typography' | 'cards' | 'code' | 'surfaces';

export interface ExtraComponentSpec {
  id: string;
  name: string;
  title: string;
  group: Exclude<ComponentGroup, 'all'>;
  theme: 'dark' | 'light' | 'both';
  description: string;
  snippet: string;
  renderPreview: (t: number) => React.ReactNode;
}

const DUEL_PAIRS = [
  { left: 'sam-altman', right: 'dario-amodei', topic: 'OpenAI vs Anthropic' },
  { left: 'jensen-huang', right: 'elon-musk', topic: 'NVIDIA vs xAI' },
  { left: 'pavel-durov', right: 'mark-zuckerberg', topic: 'Telegram vs Meta' },
] as const;

export const EXTRA_VIDEO_COMPONENTS: ExtraComponentSpec[] = [
  {
    id: 'iphone-dynamic-island',
    name: 'IPhoneDynamicIsland',
    title: 'iPhone 16 Pro + Dynamic Island',
    group: 'devices',
    theme: 'dark',
    description:
      'Мокап экрана iOS с живым раскрытием Dynamic Island и реальными иконками Apple/AI в доке.',
    snippet: `<IPhoneDynamicIsland title="ChatGPT Voice" status="Live 120fps" t={lt} />`,
    renderPreview: (t) => {
      const expand = (Math.sin(t * 2.1) + 1) / 2;
      const islandW = 66 + expand * 78;
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#171c28] to-[#0c0e14] flex items-center justify-center p-3">
          <div className="w-[188px] h-[168px] rounded-[28px] bg-[#0b0d12] border-[3px] border-[#313847] p-2.5 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.65)] relative overflow-hidden">
            {/* Dynamic Island */}
            <div className="flex justify-center">
              <div
                style={{ width: islandW }}
                className="h-[22px] rounded-full bg-black border border-white/15 px-2 flex items-center justify-between overflow-hidden"
              >
                <img
                  src="/assets/ecosystem-icons/eco-chatgpt--color.svg"
                  alt="ChatGPT"
                  className="w-3.5 h-3.5 shrink-0"
                />
                {expand > 0.45 && (
                  <span className="text-[8.5px] font-bold text-[#76C88C] whitespace-nowrap">
                    AI Voice · Live
                  </span>
                )}
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
              </div>
            </div>
            {/* Screen Hero */}
            <div className="text-center my-auto">
              <div className="text-[22px] font-bold text-white tracking-tight leading-none">
                09:41
              </div>
              <div className="text-[9px] text-white/55 mt-1">iOS · Motion Stage</div>
            </div>
            {/* iOS Dock */}
            <div className="rounded-[14px] bg-white/[0.09] backdrop-blur-md px-2.5 py-1.5 flex items-center justify-between">
              <img
                src="/assets/ecosystem-icons/eco-safari-color--ios.svg"
                alt="Safari"
                className="w-5 h-5"
              />
              <img
                src="/assets/ecosystem-icons/eco-imessage-color--default.svg"
                alt="iMessage"
                className="w-5 h-5"
              />
              <img
                src="/assets/ecosystem-icons/eco-app-store--default.svg"
                alt="App Store"
                className="w-5 h-5"
              />
              <img
                src="/assets/ecosystem-icons/eco-siri--default.svg"
                alt="Siri"
                className="w-5 h-5"
              />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'macos-dock-stage',
    name: 'MacOsDockStage',
    title: 'Рабочий стол macOS + волна дока',
    group: 'devices',
    theme: 'dark',
    description:
      'Сцена macOS Sequoia со стеклянным доком и плавной волной масштабирования официальных иконок.',
    snippet: `<MacOsDockStage apps={['macos','safari','xcode','claude','chatgpt']} t={lt} />`,
    renderPreview: (t) => {
      const apps = [
        { src: '/assets/ecosystem-icons/eco-macos-color--icon.svg', alt: 'Finder' },
        { src: '/assets/ecosystem-icons/eco-safari-color--macos.svg', alt: 'Safari' },
        { src: '/assets/ecosystem-icons/eco-apple-notes--default.svg', alt: 'Notes' },
        { src: '/assets/ecosystem-icons/eco-xcode-color--default.svg', alt: 'Xcode' },
        { src: '/assets/lobe-icons/claude-color.svg', alt: 'Claude' },
        { src: '/assets/ecosystem-icons/eco-chatgpt--color.svg', alt: 'ChatGPT' },
      ];
      const focusIdx = (t * 2.2) % apps.length;
      return (
        <div className="w-full h-full bg-[radial-gradient(circle_at_30%_20%,#2563EB_0%,#1E1B4B_52%,#0B0D14_100%)] flex flex-col justify-between p-3 relative overflow-hidden">
          {/* Menu bar */}
          <div className="flex items-center justify-between px-2.5 py-1 rounded-md bg-black/35 backdrop-blur-md text-[9px] text-white/85">
            <div className="flex items-center gap-2 font-semibold">
              <img
                src="/assets/ecosystem-icons/eco-apple-official--dark.svg"
                alt="Apple"
                className="w-2.5 h-2.5"
              />
              <span>Motion Studio</span>
            </div>
            <span className="font-mono text-white/65">120 fps</span>
          </div>
          {/* Floating Window */}
          <div className="mx-auto w-[210px] rounded-xl bg-[#141720]/90 border border-white/15 px-3 py-2 shadow-xl">
            <div className="flex items-center gap-1 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
              <span className="ml-2 text-[9px] font-mono text-white/55">macOS Sequoia</span>
            </div>
            <div className="text-[11px] font-semibold text-white">Экспорт сцены 4K · 120fps</div>
          </div>
          {/* Animated Glass Dock */}
          <div className="mx-auto rounded-2xl bg-white/[0.14] backdrop-blur-md border border-white/20 px-2.5 py-1.5 flex items-end gap-2">
            {apps.map((app, i) => {
              const dist = Math.abs(i - focusIdx);
              const boost = Math.max(0, 1 - dist * 0.65);
              const scale = 1 + boost * 0.34;
              return (
                <div
                  key={app.alt}
                  style={{
                    transform: `translateY(${(-boost * 7).toFixed(1)}px) scale(${scale.toFixed(2)})`,
                  }}
                  className="w-6 h-6 rounded-lg bg-[#111520]/80 p-0.5 flex items-center justify-center shadow"
                >
                  <img src={app.src} alt={app.alt} className="w-5 h-5 object-contain" />
                </div>
              );
            })}
          </div>
        </div>
      );
    },
  },
  {
    id: 'linux-neofetch-terminal',
    name: 'LinuxNeofetchCard',
    title: 'Linux Neofetch / Fastfetch экран',
    group: 'devices',
    theme: 'dark',
    description:
      'Терминальная карточка Linux-системы с автопереключением дистрибутивов (Arch, Ubuntu, NixOS, Fedora).',
    snippet: `<LinuxNeofetchCard distro="arch" kernel="6.12-zen" wm="Hyprland" />`,
    renderPreview: (t) => {
      const distros = [
        {
          name: 'Arch Linux',
          icon: '/assets/ecosystem-icons/eco-arch-color--default.svg',
          wm: 'Hyprland',
          color: '#38BDF8',
        },
        {
          name: 'Ubuntu 24.04',
          icon: '/assets/ecosystem-icons/eco-ubuntu-color--default.svg',
          wm: 'GNOME 47',
          color: '#FB923C',
        },
        {
          name: 'NixOS 25.05',
          icon: '/assets/ecosystem-icons/eco-nixos-color--default.svg',
          wm: 'Wayland',
          color: '#818CF8',
        },
        {
          name: 'Fedora 42',
          icon: '/assets/ecosystem-icons/eco-fedora-color--default.svg',
          wm: 'KDE Plasma',
          color: '#60A5FA',
        },
      ];
      const cur = distros[Math.floor(t * 0.55) % distros.length];
      return (
        <div className="w-full h-full bg-[#0d1016] flex items-center justify-center p-3">
          <div className="w-full max-w-[274px] rounded-[14px] bg-[#141720] border border-white/[0.12] p-3 font-mono text-[10px] shadow-xl">
            <div className="flex items-center justify-between text-white/45 text-[9px] pb-2 mb-2 border-b border-white/[0.08]">
              <span>$ fastfetch --distro</span>
              <span style={{ color: cur.color }}>● linux</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                <img src={cur.icon} alt={cur.name} className="w-8 h-8 object-contain" />
              </div>
              <div className="space-y-1 min-w-0 flex-1">
                <div className="font-bold text-white truncate" style={{ color: cur.color }}>
                  {cur.name}
                </div>
                <div className="text-[#9BA3B2] truncate">WM: {cur.wm}</div>
                <div className="text-[#9BA3B2] truncate">Shell: zsh + tmux</div>
                <div className="flex items-center gap-1 pt-0.5">
                  {['#EF4444', '#F59E0B', '#22C55E', '#38BDF8', '#A855F7', '#EC4899'].map((c) => (
                    <span key={c} style={{ backgroundColor: c }} className="w-2.5 h-2 rounded-xs" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'apple-keynote-bento',
    name: 'AppleKeynoteBento',
    title: 'Спек-сетка Apple Keynote (Bento Grid)',
    group: 'devices',
    theme: 'dark',
    description:
      'Фирменный презентационный Bento-слайд для сравнения характеристик чипов, моделей или тарифов.',
    snippet: `<AppleKeynoteBento items={[{ value: '120fps', label: 'Motion Engine' }, ...]} />`,
    renderPreview: (t) => {
      const shimmer = ((t * 55) % 140) - 20;
      return (
        <div className="w-full h-full bg-[#090b10] flex items-center justify-center p-3">
          <div className="w-full max-w-[274px] grid grid-cols-2 gap-2 relative">
            <div className="rounded-xl bg-gradient-to-br from-[#1f2636] to-[#12151e] border border-white/12 p-2.5">
              <div className="text-[19px] font-black text-white leading-none">120 fps</div>
              <div className="text-[9.5px] text-[#8E95A3] mt-1">ProMotion рендер</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[#ED8839]/25 to-[#171419] border border-[#ED8839]/35 p-2.5">
              <div className="text-[19px] font-black text-[#F5A864] leading-none">4.2×</div>
              <div className="text-[9.5px] text-[#D8C3B0] mt-1">Быстрее агентов</div>
            </div>
            <div className="col-span-2 rounded-xl bg-[#131722] border border-white/10 px-3 py-2 flex items-center justify-between overflow-hidden relative">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/ecosystem-icons/eco-apple-official--dark.svg"
                  alt="Apple"
                  className="w-4 h-4"
                />
                <img
                  src="/assets/lobe-icons/openai.svg"
                  alt="OpenAI"
                  className="w-4 h-4 brightness-0 invert"
                />
                <img src="/assets/lobe-icons/google-color.svg" alt="Google" className="w-4 h-4" />
                <img
                  src="/assets/ecosystem-icons/eco-linux-tux--default.svg"
                  alt="Linux"
                  className="w-4 h-4"
                />
              </div>
              <span className="text-[10px] font-bold text-[#38BDF8]">Full Ecosystem</span>
              <div
                style={{ left: `${shimmer}%` }}
                className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] pointer-events-none"
              />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'browser-url-reveal',
    name: 'BrowserUrlReveal',
    title: 'Адресная строка браузера + набор URL',
    group: 'devices',
    theme: 'light',
    description:
      'Анимация ввода домена в адресную строку с прогрессом загрузки для обзоров сервисов.',
    snippet: `<BrowserUrlReveal url="chatgpt.com/codex" progress={p} />`,
    renderPreview: (t) => {
      const fullUrl = 'chatgpt.com/codex';
      const cycle = t % 3.2;
      const chars = Math.min(fullUrl.length, Math.floor(cycle * 11));
      const loadP = Math.max(0, Math.min(1, (cycle - 1.5) / 1.1));
      return (
        <div className="w-full h-full bg-[#F3F5F9] flex items-center justify-center p-3.5">
          <div className="w-full max-w-[270px] rounded-2xl bg-white border border-slate-200 shadow-lg overflow-hidden">
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-mono text-[10.5px] text-[#111318] flex items-center">
                <span className="text-slate-400 mr-0.5">https://</span>
                <span>{fullUrl.slice(0, chars)}</span>
                <span className="inline-block w-[1.5px] h-3 bg-[#1D63ED] ml-0.5 animate-pulse" />
              </div>
            </div>
            <div className="h-[2.5px] bg-slate-100">
              <div
                style={{ width: `${(loadP * 100).toFixed(0)}%` }}
                className="h-full bg-[#1D63ED]"
              />
            </div>
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/ecosystem-icons/eco-chrome-color--default.svg"
                  alt="Chrome"
                  className="w-5 h-5"
                />
                <div>
                  <div className="text-[11px] font-bold text-[#111318]">Открытие сервиса</div>
                  <div className="text-[9.5px] text-slate-500">Готово за 0.4с</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[9.5px] font-bold">
                200 OK
              </span>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'chat-bubble-sequence',
    name: 'ChatBubbleSequence',
    title: 'Диалог в мессенджере (iMessage / TG)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Живая последовательность сообщений с индикатором набора «печатает…» для сторителлинга.',
    snippet: `<ChatBubbleSequence messages={[{ side: 'in', text: 'Собрал ролик?' }, { side: 'out', text: 'Да, 120fps!' }]} t={lt} />`,
    renderPreview: (t) => {
      const cycle = t % 3.8;
      const p1 = Math.min(1, cycle / 0.4);
      const p2 = Math.min(1, Math.max(0, (cycle - 0.9) / 0.4));
      const p3 = Math.min(1, Math.max(0, (cycle - 1.9) / 0.4));
      return (
        <div className="w-full h-full bg-[#10131a] flex flex-col justify-center gap-2 p-4">
          <div
            style={{ opacity: p1, transform: `translateY(${(1 - p1) * 8}px)` }}
            className="self-start max-w-[82%] rounded-2xl rounded-bl-sm bg-[#1f2430] px-3 py-1.5 text-[11px] text-[#E5E9F0]"
          >
            Какие иконки нужны для нового видео?
          </div>
          <div
            style={{ opacity: p2, transform: `translateY(${(1 - p2) * 8}px)` }}
            className="self-end max-w-[84%] rounded-2xl rounded-br-sm bg-[#1D63ED] px-3 py-1.5 text-[11px] font-medium text-white"
          >
            Apple, Google, Linux, WeChat и 100 портретов IT!
          </div>
          <div
            style={{ opacity: p3, transform: `translateY(${(1 - p3) * 8}px)` }}
            className="self-start inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#1f2430] px-3 py-2"
          >
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                style={{ opacity: 0.35 + ((Math.sin(t * 6 - dot * 1.1) + 1) / 2) * 0.65 }}
                className="w-1.5 h-1.5 rounded-full bg-[#ED8839]"
              />
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'ai-release-timeline',
    name: 'AiReleaseTimeline',
    title: 'Таймлайн релизов ИИ (2023 → 2026)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Горизонтальная хронология ключевых релизов моделей с официальными SVG-логотипами и бегущим маркером.',
    snippet: `<AiReleaseTimeline milestones={[{ year: '2023', label: 'GPT-4' }, ...]} t={lt} />`,
    renderPreview: (t) => {
      const progress = (t * 0.28) % 1;
      const points = [
        { year: '2023', icon: '/assets/lobe-icons/openai.svg', mono: true, label: 'GPT-4' },
        {
          year: '2024',
          icon: '/assets/lobe-icons/claude-color.svg',
          mono: false,
          label: 'Claude 3.5',
        },
        { year: '2025', icon: '/assets/lobe-icons/deepseek-color.svg', mono: false, label: 'R1' },
        { year: '2026', icon: '/assets/lobe-icons/gemini-color.svg', mono: false, label: 'Agents' },
      ];
      return (
        <div className="w-full h-full bg-[#11131a] flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-[274px] relative pt-4">
            <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
              <div
                style={{ width: `${(progress * 100).toFixed(1)}%` }}
                className="h-full bg-gradient-to-r from-[#ED8839] to-[#38BDF8]"
              />
            </div>
            <div className="grid grid-cols-4 gap-1 mt-3">
              {points.map((pt, idx) => {
                const active = progress >= idx / 3.4;
                return (
                  <div
                    key={pt.year}
                    className={`flex flex-col items-center gap-1 transition-opacity ${
                      active ? 'opacity-100' : 'opacity-35'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center ${
                        active
                          ? 'bg-[#1a1f2b] border-[#ED8839]/60 shadow-[0_0_14px_rgba(237,136,57,0.3)]'
                          : 'bg-[#151822] border-white/10'
                      }`}
                    >
                      <img
                        src={pt.icon}
                        alt={pt.label}
                        className={`w-4 h-4 object-contain ${pt.mono ? 'brightness-0 invert' : ''}`}
                      />
                    </div>
                    <span className="font-mono text-[9.5px] font-bold text-[#ED8839]">
                      {pt.year}
                    </span>
                    <span className="text-[9px] text-[#9BA3B2] truncate">{pt.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'pricing-flash-comparison',
    name: 'PricingFlashCard',
    title: 'Вспышка цены / экономии (API vs Pro)',
    group: 'cards',
    theme: 'dark',
    description:
      'Контрастный блок сравнения стоимости подписки или API с зачёркиванием старой цены.',
    snippet: `<PricingFlashCard oldPrice="$200" newPrice="$20" badge="−90%" />`,
    renderPreview: (t) => {
      const pulse = 1 + Math.sin(t * 4) * 0.04;
      return (
        <div className="w-full h-full bg-[#111319] flex items-center justify-center p-4">
          <div className="w-full max-w-[260px] rounded-2xl bg-[#171b24] border border-white/[0.11] p-4 flex items-center justify-between">
            <div>
              <div className="text-[10.5px] uppercase tracking-wider text-[#8E95A3] font-semibold">
                Бюджет токенов
              </div>
              <div className="flex items-baseline gap-2.5 mt-1">
                <span className="text-[15px] font-mono text-[#7D8594] line-through">$200</span>
                <span className="text-[28px] font-black text-[#F5F7FA] tabular-nums leading-none">
                  $20
                </span>
              </div>
            </div>
            <div
              style={{ transform: `scale(${pulse.toFixed(3)})` }}
              className="px-3 py-1.5 rounded-xl bg-[#22C55E]/20 border border-[#22C55E]/45 text-[#4ADE80] font-mono text-sm font-black"
            >
              −90%
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'karaoke-reels-captions',
    name: 'KaraokeReelsCaptions',
    title: 'Караоке-субтитры Reels / Shorts',
    group: 'typography',
    theme: 'dark',
    description:
      'Пословная подсветка активного слова с упругим pop-эффектом для вертикальных видео 9:16.',
    snippet: `<KaraokeReelsCaptions words={['Собери', 'ролик', 'в', '120 fps', 'быстро']} t={lt} />`,
    renderPreview: (t) => {
      const words = ['Собери', 'видео', 'в', '120 fps', 'за', 'минуту'];
      const activeIdx = Math.floor(t * 2.4) % words.length;
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#171a24] to-[#0c0e13] flex flex-col items-center justify-center p-4">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 max-w-[260px]">
            {words.map((w, idx) => {
              const active = idx === activeIdx;
              return (
                <span
                  key={w}
                  style={{ transform: active ? 'scale(1.12)' : 'scale(1)' }}
                  className={`px-2 py-0.5 rounded-lg text-[17px] font-black tracking-tight transition-all ${
                    active
                      ? 'bg-[#ED8839] text-[#111317] shadow-[0_6px_18px_rgba(237,136,57,0.45)]'
                      : idx < activeIdx
                        ? 'text-white'
                        : 'text-white/40'
                  }`}
                >
                  {w}
                </span>
              );
            })}
          </div>
        </div>
      );
    },
  },
  {
    id: 'live-metric-sparkline',
    name: 'LiveMetricSparkline',
    title: 'График роста / акций (Live Sparkline)',
    group: 'cards',
    theme: 'dark',
    description:
      'Анимированный векторный график роста с заливкой градиентом и светящейся точкой тренда.',
    snippet: `<LiveMetricSparkline label="AI Adoption" delta="+342%" t={lt} />`,
    renderPreview: (t) => {
      const draw = Math.min(1, (t % 3.0) / 1.4);
      const dashOffset = (1 - draw) * 260;
      return (
        <div className="w-full h-full bg-[#101319] flex items-center justify-center p-3.5">
          <div className="w-full max-w-[270px] rounded-2xl bg-[#151923] border border-white/[0.1] p-3.5">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-[10px] text-[#8E95A3]">Токенов в день</div>
                <div className="text-[16px] font-black text-white tabular-nums">1.42B</div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-[#4ADE80] font-mono text-[11px] font-bold">
                +342%
              </span>
            </div>
            <svg viewBox="0 0 240 62" className="w-full h-[58px]" fill="none">
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#4ADE80" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 4 54 C 36 52, 54 42, 82 38 C 110 34, 134 40, 162 24 C 190 10, 212 12, 234 6 L 234 60 L 4 60 Z"
                fill="url(#sparkFill)"
                opacity={draw}
              />
              <path
                d="M 4 54 C 36 52, 54 42, 82 38 C 110 34, 134 40, 162 24 C 190 10, 212 12, 234 6"
                stroke="#4ADE80"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="260"
                strokeDashoffset={dashOffset}
              />
              {draw > 0.92 && <circle cx="234" cy="6" r="4" fill="#4ADE80" />}
            </svg>
          </div>
        </div>
      );
    },
  },
  {
    id: 'screen-focus-spotlight',
    name: 'ScreenFocusSpotlight',
    title: 'Прицел-зум / фокус экрана (Tutorial)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Виньетка и анимированная рамка наведения для акцента на кнопке или строке кода в скринкасте.',
    snippet: `<ScreenFocusSpotlight target="Export 120fps" zoom="2.2×" t={lt} />`,
    renderPreview: (t) => {
      const pulse = 1 + Math.sin(t * 3.5) * 0.05;
      return (
        <div className="w-full h-full bg-[#0d1016] flex items-center justify-center p-4 relative overflow-hidden">
          <div className="grid grid-cols-3 gap-2 opacity-25 w-full max-w-[260px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-9 rounded-lg bg-white/10" />
            ))}
          </div>
          <div
            style={{ transform: `scale(${pulse.toFixed(3)})` }}
            className="absolute px-4 py-2 rounded-xl bg-[#161b26] border-2 border-[#38BDF8] shadow-[0_0_0_999px_rgba(6,8,12,0.52),0_0_24px_rgba(56,189,248,0.45)] flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
            <span className="text-[12px] font-bold text-white">Export 120fps</span>
            <span className="font-mono text-[9.5px] text-[#38BDF8] bg-[#38BDF8]/15 px-1.5 py-0.5 rounded">
              2.2×
            </span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'transition-wipe-deck',
    name: 'TransitionWipeOverlay',
    title: 'Кинематографичный переход-шторка (Wipe)',
    group: 'surfaces',
    theme: 'both',
    description:
      'Чистый векторный переход-шторка с диагональным лучом для склейки сцен под whoosh-звук.',
    snippet: `<TransitionWipeOverlay progress={wipeP} accent="#ED8839" />`,
    renderPreview: (t) => {
      const p = (t * 0.55) % 1;
      const x = -40 + p * 180;
      return (
        <div className="w-full h-full bg-[#12141b] relative overflow-hidden flex items-center justify-center">
          <div className="text-center">
            <div className="text-[16px] font-black text-white">Сцена A → Сцена B</div>
            <div className="text-[10.5px] text-[#8E95A3] mt-1 font-mono">whoosh wipe · 280ms</div>
          </div>
          <div
            style={{ left: `${x}%` }}
            className="absolute inset-y-0 w-[34%] bg-gradient-to-r from-transparent via-[#ED8839] to-[#1D63ED] skew-x-[-18deg] opacity-90 pointer-events-none shadow-[0_0_32px_rgba(237,136,57,0.55)]"
          />
        </div>
      );
    },
  },
  {
    id: 'global-tech-hub-radar',
    name: 'GlobalTechHubRadar',
    title: 'Карта ИИ-регионов (US · EU · CN · RU)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Радар-сравнение экосистем США, Европы, Китая и России с официальными логотипами платформ.',
    snippet: `<GlobalTechHubRadar regions={['US','EU','CN','RU']} t={lt} />`,
    renderPreview: (t) => {
      const activeIdx = Math.floor(t * 0.8) % 4;
      const hubs = [
        { code: 'US', label: 'США', icon: '/assets/lobe-icons/openai.svg', mono: true },
        { code: 'EU', label: 'Европа', icon: '/assets/lobe-icons/mistral-color.svg', mono: false },
        { code: 'CN', label: 'Китай', icon: '/assets/lobe-icons/deepseek-color.svg', mono: false },
        { code: 'RU', label: 'Россия', icon: '/assets/social-icons/ru-yandex.svg', mono: false },
      ];
      return (
        <div className="w-full h-full bg-[#0e1118] mg-stage-grid flex items-center justify-center p-3.5">
          <div className="grid grid-cols-2 gap-2 w-full max-w-[270px]">
            {hubs.map((h, i) => {
              const active = i === activeIdx;
              return (
                <div
                  key={h.code}
                  className={`rounded-xl px-2.5 py-2 border flex items-center gap-2.5 transition-all ${
                    active
                      ? 'bg-[#1a2130] border-[#ED8839] shadow-[0_0_16px_rgba(237,136,57,0.25)]'
                      : 'bg-[#141720] border-white/[0.08] opacity-75'
                  }`}
                >
                  <img
                    src={h.icon}
                    alt={h.label}
                    className={`w-5 h-5 object-contain shrink-0 ${h.mono ? 'brightness-0 invert' : ''}`}
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-white leading-tight">{h.label}</div>
                    <div className="font-mono text-[9px] text-[#8E95A3]">{h.code} Hub</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    },
  },
  {
    id: 'sfx-whoosh-cue-strip',
    name: 'SfxWhooshCueStrip',
    title: 'Таймлайн саунд-дизайна (SFX Whoosh)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Визуальная дорожка маркеров звуковых переходов (WHOOSH, POP, IMPACT, TICK) с бегущим плейхедом.',
    snippet: `<SfxWhooshCueStrip cues={['WHOOSH','POP','IMPACT','TICK']} t={lt} />`,
    renderPreview: (t) => {
      const playhead = (t * 36) % 100;
      const cues = [
        { pos: 14, label: 'WHOOSH', color: '#38BDF8' },
        { pos: 38, label: 'POP', color: '#ED8839' },
        { pos: 64, label: 'IMPACT', color: '#EF4444' },
        { pos: 86, label: 'TICK', color: '#4ADE80' },
      ];
      return (
        <div className="w-full h-full bg-[#101218] flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-[274px] rounded-xl bg-[#161a24] border border-white/[0.1] p-3 relative overflow-hidden">
            <div className="flex items-center justify-between text-[9.5px] font-mono text-[#8E95A3] mb-3">
              <span>SFX MASTER TRACK</span>
              <span className="text-[#ED8839]">−6.0 dB</span>
            </div>
            <div className="relative h-12 rounded-lg bg-[#0d1016] border border-white/[0.06] flex items-center px-2">
              {cues.map((c) => {
                const hit = Math.abs(playhead - c.pos) < 8;
                return (
                  <div
                    key={c.label}
                    style={{ left: `${c.pos}%` }}
                    className="absolute -translate-x-1/2 flex flex-col items-center gap-1"
                  >
                    <span
                      style={{
                        backgroundColor: c.color,
                        transform: hit ? 'scale(1.22)' : 'scale(1)',
                      }}
                      className="px-1.5 py-0.5 rounded text-[8px] font-black text-[#0b0d12] transition-transform"
                    >
                      {c.label}
                    </span>
                  </div>
                );
              })}
              <div
                style={{ left: `${playhead}%` }}
                className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_10px_#FFFFFF]"
              />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'live-social-poll',
    name: 'LiveSocialPollCard',
    title: 'Интерактивный опрос (Telegram / X Poll)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Анимированные полосы голосования с плавным набором процентов для вовлечения зрителей.',
    snippet: `<LiveSocialPollCard question="Главный AI-агент 2026?" options={[...]} t={lt} />`,
    renderPreview: (t) => {
      const fill = Math.min(1, (t % 3.2) / 1.0);
      const opts = [
        { label: 'Claude Code', pct: 54, win: true },
        { label: 'OpenAI Codex', pct: 29, win: false },
        { label: 'DeepSeek / OpenCode', pct: 17, win: false },
      ];
      return (
        <div className="w-full h-full bg-[#10131a] flex items-center justify-center p-3.5">
          <div className="w-full max-w-[270px] rounded-2xl bg-[#161a24] border border-white/[0.1] p-3 space-y-2">
            <div className="text-[11.5px] font-bold text-white">Главный CLI-агент 2026?</div>
            {opts.map((o) => (
              <div
                key={o.label}
                className="relative rounded-lg bg-white/[0.05] overflow-hidden px-2.5 py-1.5 flex items-center justify-between text-[10.5px]"
              >
                <div
                  style={{ width: `${(o.pct * fill).toFixed(1)}%` }}
                  className={`absolute inset-y-0 left-0 ${
                    o.win ? 'bg-[#ED8839]/30' : 'bg-white/[0.08]'
                  }`}
                />
                <span className="relative z-10 font-medium text-[#F3F5F8]">{o.label}</span>
                <span className="relative z-10 font-mono text-[10px] font-bold text-[#F5A864] tabular-nums">
                  {Math.round(o.pct * fill)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    id: 'leader-versus-duel',
    name: 'LeaderVersusDuel',
    title: 'VS-дуэль личностей IT и ИИ (Wikimedia)',
    group: 'graphics',
    theme: 'dark',
    description:
      'Динамический сплит-экран противостояния глав техгигантов с реальными портретами из каталога.',
    snippet: `<LeaderVersusDuel left="sam-altman" right="dario-amodei" topic="OpenAI vs Anthropic" />`,
    renderPreview: (t) => {
      const pair = DUEL_PAIRS[Math.floor(t * 0.45) % DUEL_PAIRS.length];
      const left = TECH_LEADERS.find((l) => l.slug === pair.left) ?? TECH_LEADERS[0];
      const right = TECH_LEADERS.find((l) => l.slug === pair.right) ?? TECH_LEADERS[1];
      return (
        <div className="w-full h-full bg-[#0e1017] flex flex-col justify-between p-3 relative overflow-hidden">
          <div className="flex-1 flex items-center justify-around relative">
            <div className="flex flex-col items-center gap-1.5">
              <img
                src={left.imageSrc}
                alt={left.name}
                className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-[#ED8839] shadow-lg"
              />
              <span className="text-[10.5px] font-bold text-white max-w-[100px] truncate">
                {left.ruName}
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#111318] border-2 border-[#ED8839] text-[10px] font-black text-white flex items-center justify-center shadow-[0_0_18px_rgba(237,136,57,0.45)]">
              VS
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <img
                src={right.imageSrc}
                alt={right.name}
                className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-[#38BDF8] shadow-lg"
              />
              <span className="text-[10.5px] font-bold text-white max-w-[100px] truncate">
                {right.ruName}
              </span>
            </div>
          </div>
          <div className="text-center font-mono text-[10px] text-[#9BA3B2] pt-1 border-t border-white/[0.07]">
            {pair.topic}
          </div>
        </div>
      );
    },
  },
];
