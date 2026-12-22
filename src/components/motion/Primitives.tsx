import React from 'react';
import { clamp, easeOutBack, easeOutCubic, progressBetween } from '../../motion/timeline';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  radius?: number;
}

/**
 * @agent-id model-limit-card
 * @agent-role proof
 * @agent-tags glass, card, dark, лимиты, карточка, чеклист
 * @agent-when-to-use Базовый стеклянный контейнер с бликом граней для карточек лимитов, чек-листов и команд на тёмной сцене.
 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  style,
  radius = 22,
}) => (
  <div style={{ borderRadius: radius, ...style }} className={`mg-card ${className}`}>
    {children}
  </div>
);

/**
 * Computes deterministic opacity, translateY, scale, and blur styles
 * matching the soft blur-into-focus choreography of the reference video.
 */
export function revealStyle(
  t: number,
  start: number,
  duration = 0.42,
  options?: { y?: number; x?: number; scaleFrom?: number; blur?: number; back?: boolean },
): React.CSSProperties {
  const p = progressBetween(t, start, start + duration);
  const eased = options?.back ? easeOutBack(p, 1.35) : easeOutCubic(p);
  const inv = 1 - easeOutCubic(p);
  const y = (options?.y ?? 14) * inv;
  const x = (options?.x ?? 0) * inv;
  const s0 = options?.scaleFrom ?? 0.96;
  const scale = s0 + (1 - s0) * eased;
  const blur = (options?.blur ?? 10) * inv;

  return {
    opacity: clamp(p * 1.35, 0, 1),
    transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
    filter: blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none',
    willChange: 'transform, opacity, filter',
  };
}

/** Smooth pop-in for square icon cards and keycaps */
export function popStyle(
  t: number,
  start: number,
  duration = 0.36,
  yOffset = 22,
): React.CSSProperties {
  const p = progressBetween(t, start, start + duration);
  const e = easeOutBack(p, 1.55);
  const scale = 0.72 + 0.28 * e;
  const y = yOffset * (1 - easeOutCubic(p));
  const blur = 6 * (1 - easeOutCubic(p));
  return {
    opacity: clamp(p * 1.6, 0, 1),
    transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
    filter: blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none',
    willChange: 'transform, opacity, filter',
  };
}

interface ProgressTrackProps {
  percent: number; // 0..100
  tone?: 'orange' | 'white';
  height?: number;
  className?: string;
}

/**
 * @agent-id before-after-bars
 * @agent-role comparison
 * @agent-tags progress, bar, metric, сравнение, было-стало, лимиты
 * @agent-when-to-use Горизонтальная шкала расхода токенов, лимитов модели или сравнения «было / стало».
 */
export const ProgressTrack: React.FC<ProgressTrackProps> = ({
  percent,
  tone = 'orange',
  height = 12,
  className = '',
}) => {
  const pct = clamp(percent, 0, 100);
  const fillBg =
    tone === 'orange'
      ? 'linear-gradient(90deg, #E57A2E 0%, #F29543 100%)'
      : 'linear-gradient(90deg, #DCE2EA 0%, #F4F7FA 100%)';

  return (
    <div
      style={{ height, borderRadius: height / 2 }}
      className={`w-full bg-[#262b33] overflow-hidden relative ${className}`}
    >
      <div
        style={{
          width: `${pct.toFixed(2)}%`,
          height: '100%',
          borderRadius: height / 2,
          background: fillBg,
          boxShadow:
            tone === 'orange'
              ? '0 0 12px rgba(237, 136, 57, 0.35)'
              : '0 0 8px rgba(255, 255, 255, 0.18)',
        }}
      />
    </div>
  );
};

interface StatusIndicatorProps {
  label: string;
  color?: 'coral' | 'green';
  className?: string;
}

/**
 * @agent-id status-indicator-row
 * @agent-role explainer
 * @agent-tags status, indicator, coral, green, статус, агент
 * @agent-when-to-use Компактный бинарный индикатор состояния («впустую / в норме», ошибка / готово) на тёмной сцене.
 */
export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  label,
  color = 'coral',
  className = '',
}) => (
  <span className={`inline-flex items-center gap-2 text-[19px] font-medium ${className}`}>
    <span
      className="inline-block w-[13px] h-[13px] rounded-[4px] shrink-0"
      style={{
        backgroundColor: color === 'coral' ? '#E56B5D' : '#65C484',
      }}
    />
    <span className="text-[#AEB5C2]">{label}</span>
  </span>
);

interface SceneHeadingProps {
  lines: string[];
  t: number;
  startTimes?: number[];
  className?: string;
}

/**
 * @agent-id kinetic-dark-heading
 * @agent-role hook
 * @agent-tags хук, заголовок, интро, кинетика, blur, 120fps, dark, heading
 * @agent-when-to-use Ставь в первые 0–3 секунды ролика или на смене главы, чтобы задать главный тезис (2–3 короткие строки).
 */
export const SceneHeading: React.FC<SceneHeadingProps> = ({
  lines,
  t,
  startTimes,
  className = '',
}) => (
  <h2
    className={`text-center font-bold tracking-[-0.025em] text-[#F5F7FA] leading-[1.15] text-[37px] ${className}`}
  >
    {lines.map((line, idx) => {
      const st = startTimes ? (startTimes[idx] ?? idx * 0.22) : idx * 0.22;
      return (
        <span key={idx} className="block" style={revealStyle(t, st, 0.44, { y: 10, blur: 12 })}>
          {line}
        </span>
      );
    })}
  </h2>
);
