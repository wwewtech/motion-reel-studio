import React, { useId } from 'react';
import { revealStyle } from './Primitives';

/**
 * Authentic 4-point Google Gemini / Neon sparkle icon matching Video 2 1-to-1:
 * Single continuous concave 4-point star with smooth 4-corner Google radial color blend
 * (Red top #EA4335, Yellow left #FBBC04, Green bottom #34A853, Blue right & core #4285F4).
 */
export const NeonSparkleIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 34,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `gemClip_${uid}`;
  const gBlue = `gemBlue_${uid}`;
  const gRed = `gemRed_${uid}`;
  const gYellow = `gemYellow_${uid}`;
  const gGreen = `gemGreen_${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 20 2.5 C 21.3 12.6, 27.4 18.7, 37.5 20 C 27.4 21.3, 21.3 27.4, 20 37.5 C 18.7 27.4, 12.6 21.3, 2.5 20 C 12.6 18.7, 18.7 12.6, 20 2.5 Z" />
        </clipPath>
        <radialGradient id={gBlue} cx="72%" cy="50%" r="68%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
        <radialGradient id={gRed} cx="46%" cy="8%" r="54%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="48%" stopColor="#EA4335" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gYellow} cx="10%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="46%" stopColor="#FBBC04" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FBBC04" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gGreen} cx="48%" cy="92%" r="52%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="50%" stopColor="#34A853" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="40" height="40" fill={`url(#${gBlue})`} />
        <rect x="0" y="0" width="40" height="40" fill={`url(#${gRed})`} />
        <rect x="0" y="0" width="40" height="40" fill={`url(#${gYellow})`} />
        <rect x="0" y="0" width="40" height="40" fill={`url(#${gGreen})`} />
      </g>
    </svg>
  );
};

/** Exact flat pixel-art Clawd (Claude Code CLI mascot) for Video 2 floating tiles */
export const ClawdFlatIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 44,
  className = '',
}) => (
  <svg
    width={size}
    height={size * 0.78}
    viewBox="0 0 28 22"
    fill="none"
    className={`pixelated ${className}`}
    aria-hidden="true"
  >
    {/* Left & right stubby arms */}
    <rect x="1" y="9" width="3" height="4" fill="#D97757" />
    <rect x="24" y="9" width="3" height="4" fill="#D97757" />
    {/* Main terracotta rectangular body */}
    <rect x="4" y="3" width="20" height="13" fill="#D97757" />
    {/* Crisp white rectangular eyes matching Video 2 crop */}
    <rect x="8" y="7" width="2.4" height="3.2" fill="#FFFFFF" />
    <rect x="17.6" y="7" width="2.4" height="3.2" fill="#FFFFFF" />
    {/* Four stubby pixel feet (2 pairs) */}
    <rect x="6" y="16" width="2.4" height="3.6" fill="#C96848" />
    <rect x="9.6" y="16" width="2.4" height="3.6" fill="#C96848" />
    <rect x="16" y="16" width="2.4" height="3.6" fill="#C96848" />
    <rect x="19.6" y="16" width="2.4" height="3.6" fill="#C96848" />
  </svg>
);

/**
 * Top 5-step progress pill stepper seen across Cases 1..5 in Video 2.
 * @agent-id case-stepper-bar
 * @agent-role explainer
 * @agent-tags прогресс, степпер, шаги, кейсы, stepper, progress, light
 * @agent-when-to-use Закрепляй в верхней части экрана на протяжении многошагового разбора (1..5), чтобы зритель видел прогресс.
 */
export const CaseStepper: React.FC<{ activeCase: number }> = ({ activeCase }) => (
  <div className="flex items-center justify-center gap-0">
    {[1, 2, 3, 4, 5].map((num, idx) => {
      const done = num < activeCase;
      const active = num === activeCase;
      return (
        <React.Fragment key={num}>
          <div
            className={`w-[28px] h-[28px] rounded-full inline-flex items-center justify-center text-[13px] font-bold transition-all ${
              done
                ? 'bg-[#111318] text-white'
                : active
                  ? 'bg-[#1D63ED] text-white shadow-[0_4px_12px_rgba(29,99,237,0.4)]'
                  : 'bg-[#D0D5DF] text-white'
            }`}
          >
            {done ? (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M 3 7.2 L 5.8 10 L 11 4.4"
                  stroke="white"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              num
            )}
          </div>
          {idx < 4 && (
            <div
              className="w-[18px] h-[2px]"
              style={{
                backgroundColor: num < activeCase ? '#111318' : '#DCE1EA',
              }}
            />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

export type AuroraTone = 'blue' | 'violet' | 'teal';

/**
 * Signature curved luminous plasma / aurora dome rising across the lower half
 * of the white 9:16 stage — with glowing upper caustic ribbons matching Video 2.
 * @agent-id aurora-dome-surface
 * @agent-role transition
 * @agent-tags фон, купол, аврора, плазма, подложка, surface, backdrop, aurora
 * @agent-when-to-use Ставь как нижнюю световую подложку сцены в светлых роликах, меняя тон между главами (blue, violet, teal).
 */
export const AuroraDome: React.FC<{
  tone: AuroraTone;
  t: number;
  heightPct?: number;
  fullBleed?: boolean;
  children?: React.ReactNode;
}> = ({ tone, t, heightPct = 55, fullBleed = false, children }) => {
  const driftX = Math.sin(t * 0.85) * 26;
  const driftY = Math.cos(t * 0.65) * 14;

  const palettes: Record<
    AuroraTone,
    {
      base: string;
      archCrest: string;
      glow1: string;
      glow2: string;
      ribbon: string;
      caustic: string;
    }
  > = {
    blue: {
      base: '#041A3B',
      archCrest: 'rgba(38, 174, 255, 0.96)',
      glow1: 'rgba(18, 130, 246, 0.96)',
      glow2: 'rgba(10, 74, 172, 0.88)',
      ribbon: 'rgba(148, 230, 255, 0.92)',
      caustic: 'rgba(218, 248, 255, 0.72)',
    },
    violet: {
      base: '#190A3E',
      archCrest: 'rgba(178, 126, 255, 0.96)',
      glow1: 'rgba(139, 92, 246, 0.96)',
      glow2: 'rgba(84, 29, 178, 0.86)',
      ribbon: 'rgba(232, 200, 255, 0.92)',
      caustic: 'rgba(248, 232, 255, 0.74)',
    },
    teal: {
      base: '#042636',
      archCrest: 'rgba(40, 224, 242, 0.96)',
      glow1: 'rgba(14, 184, 210, 0.94)',
      glow2: 'rgba(8, 114, 148, 0.86)',
      ribbon: 'rgba(164, 248, 255, 0.92)',
      caustic: 'rgba(222, 252, 255, 0.72)',
    },
  };

  const p = palettes[tone];

  return (
    <div
      style={{
        height: fullBleed ? '100%' : `${heightPct}%`,
        borderTopLeftRadius: fullBleed ? 0 : '50% 96px',
        borderTopRightRadius: fullBleed ? 0 : '50% 96px',
        background: `linear-gradient(180deg, ${p.glow1} 0%, ${p.glow2} 36%, ${p.base} 100%)`,
      }}
      className="absolute bottom-0 inset-x-0 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Luminous upper-horizon plasma crest */}
      <div
        style={{
          transform: `translate3d(${(driftX * 0.7).toFixed(1)}px, 0, 0)`,
          background: `radial-gradient(ellipse 84% 40% at 50% 2%, ${p.caustic} 0%, ${p.archCrest} 34%, transparent 74%)`,
        }}
        className="absolute -inset-x-12 top-0 h-[56%] blur-[20px] pointer-events-none"
      />
      {/* Flowing diagonal plasma aurora streaks */}
      <div
        style={{
          transform: `translate3d(${driftX.toFixed(1)}px, ${driftY.toFixed(1)}px, 0) rotate(-14deg)`,
          background: `radial-gradient(ellipse 88% 44% at 50% 42%, ${p.glow1} 0%, ${p.glow2} 48%, transparent 80%)`,
        }}
        className="absolute -inset-x-24 top-[10%] h-[68%] blur-[24px] pointer-events-none"
      />
      {/* Bright silk caustic light band */}
      <div
        style={{
          transform: `translate3d(${(-driftX * 0.85).toFixed(1)}px, ${(driftY * 0.6).toFixed(1)}px, 0) rotate(-18deg)`,
          background: `linear-gradient(90deg, transparent 4%, ${p.ribbon} 38%, ${p.caustic} 52%, ${p.archCrest} 72%, transparent 96%)`,
        }}
        className="absolute -inset-x-16 top-[22%] h-[92px] blur-[22px] opacity-90 pointer-events-none"
      />
      {/* Subtle bottom depth vignette */}
      <div
        style={{
          background:
            'radial-gradient(ellipse 95% 58% at 50% 100%, rgba(2, 8, 22, 0.76) 0%, transparent 72%)',
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Dome content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-[36px]">
        {children}
      </div>
    </div>
  );
};

/**
 * Clean white-background headline supporting optional blue highlight word & editorial italic.
 * @agent-id editorial-light-headline
 * @agent-role hook
 * @agent-tags заголовок, светлая-тема, редакция, курсив, editorial, light, headline
 * @agent-when-to-use Выбирай для светлых аналитических роликов, разборов кейсов и премиального редакционного ритма.
 */
export const LightHeadline: React.FC<{
  lines: Array<React.ReactNode>;
  lt: number;
  startTimes?: number[];
  darkBg?: boolean;
  className?: string;
}> = ({ lines, lt, startTimes, darkBg = false, className = '' }) => (
  <h2
    className={`text-center font-semibold tracking-[-0.025em] leading-[1.15] text-[41px] ${
      darkBg ? 'text-white' : 'text-[#111318]'
    } ${className}`}
  >
    {lines.map((line, idx) => {
      const st = startTimes ? (startTimes[idx] ?? idx * 0.2) : idx * 0.2;
      return (
        <span key={idx} className="block" style={revealStyle(lt, st, 0.4, { y: 12, blur: 8 })}>
          {line}
        </span>
      );
    })}
  </h2>
);
