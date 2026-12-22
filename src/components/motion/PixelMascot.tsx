import React from 'react';

export type MascotVariant =
  'laptop' | 'thinking' | 'magnifier' | 'checker' | 'visor' | 'question' | 'wrench';

interface PixelMascotProps {
  variant: MascotVariant;
  time: number;
  size?: number;
  className?: string;
}

/**
 * Exact pixel-accurate Claude Code (Clawd) mascot matching Video 1 1-to-1:
 * Authentic terracotta coral body (#DD8463 / #E69577 top rim / #C26B4C shadow),
 * crisp dark rectangular eyes, stubby side arms, 4 pixel legs, and crisp pixel props.
 * @agent-id pixel-mascot-deck
 * @agent-role callout
 * @agent-tags маскот, персонаж, clawd, claude-code, пиксель-арт, mascot, agent
 * @agent-when-to-use Добавляй рядом с тезисом про AI-агента, чтобы очеловечить сцену (laptop, thinking, magnifier, checker, visor, question, wrench).
 */
export const PixelMascot: React.FC<PixelMascotProps> = ({
  variant,
  time,
  size = 120,
  className = '',
}) => {
  const bob = Math.sin(time * 4.5) * 1.1;
  const dotPhase = Math.floor(time * 2.4) % 4;
  const blinkPhase = Math.floor(time * 2.2) % 2;

  if (variant === 'laptop') {
    const floatA = Math.sin(time * 3.6) * 2.0;
    const floatB = Math.cos(time * 3.1 + 1) * 1.8;
    return (
      <svg
        width={size}
        height={size * 0.84}
        viewBox="0 0 36 30"
        fill="none"
        className={`pixelated ${className}`}
        aria-hidden="true"
      >
        {/* Floating dark-teal code pixels above mascot */}
        <rect x="6" y={2.5 + floatA * 0.4} width="2" height="2" fill="#2A5872" />
        <rect x="19" y={1.2 + floatB * 0.4} width="1.6" height="1.6" fill="#3C7FA1" />
        <rect x="29" y={2.2 - floatA * 0.35} width="2" height="2" fill="#28526B" />

        {/* Terracotta Clawd body */}
        <g transform={`translate(0, ${bob * 0.25})`}>
          <rect x="5" y="15" width="3" height="3.5" fill="#D67C5B" />
          <rect x="28" y="15" width="3" height="3.5" fill="#D67C5B" />
          <rect x="8" y="9" width="20" height="13.5" fill="#DE8564" />
          <rect x="8" y="9" width="20" height="1.5" fill="#EA9B7C" />
          <rect x="8" y="21" width="20" height="1.5" fill="#C46D4D" />
          {/* Crisp dark pixel eyes */}
          <rect x="12" y="13" width="2" height="2.8" fill="#14161A" />
          <rect x="22" y="13" width="2" height="2.8" fill="#14161A" />
          {/* Feet */}
          <rect x="9" y="22.5" width="2.4" height="2.5" fill="#BE6848" />
          <rect x="24.6" y="22.5" width="2.4" height="2.5" fill="#BE6848" />
        </g>

        {/* Metallic silver-blue pixel laptop */}
        <rect x="10" y="17" width="16" height="10" fill="#7D95AC" />
        <rect x="11" y="18" width="14" height="8" fill="#9BB2C8" />
        <rect x="11" y="18" width="14" height="1" fill="#BDD2E6" />
        <rect x="8.5" y="26.5" width="19" height="1.6" fill="#64798E" />
        {/* Glowing cyan screen emblem */}
        <rect x="16.2" y="20.4" width="3.6" height="3.2" fill="#38BDF8" />
        <rect x="17.2" y="21.2" width="1.6" height="1.6" fill="#E0F2FE" />
      </svg>
    );
  }

  if (variant === 'thinking') {
    return (
      <svg
        width={size}
        height={size * 1.05}
        viewBox="0 0 38 40"
        fill="none"
        className={`pixelated ${className}`}
        aria-hidden="true"
      >
        <g transform={`translate(0, ${Math.sin(time * 2.6) * 0.7})`}>
          <rect x="17" y="4" width="15" height="2" fill="#EEF2F8" />
          <rect x="15" y="6" width="19" height="10" fill="#F8FAFC" />
          <rect x="17" y="16" width="15" height="2" fill="#DCE3EE" />
          <rect x="15" y="18.5" width="3" height="2" fill="#EEF2F8" />
          <rect x="13" y="21" width="2" height="1.6" fill="#D5DDE8" />
          <rect
            x="18.5"
            y="10"
            width="2.2"
            height="2.2"
            fill="#3B82F6"
            opacity={dotPhase >= 1 ? 1 : 0.25}
          />
          <rect
            x="23.4"
            y="10"
            width="2.2"
            height="2.2"
            fill="#3B82F6"
            opacity={dotPhase >= 2 ? 1 : 0.25}
          />
          <rect
            x="28.3"
            y="10"
            width="2.2"
            height="2.2"
            fill="#3B82F6"
            opacity={dotPhase >= 3 ? 1 : 0.25}
          />
        </g>

        <g transform={`translate(0, ${bob * 0.22})`}>
          <rect x="3" y="28" width="3" height="3" fill="#D67C5B" />
          <rect x="24" y="28" width="3" height="3" fill="#D67C5B" />
          <rect x="6" y="23" width="18" height="11" fill="#DE8564" />
          <rect x="6" y="23" width="18" height="1.4" fill="#EA9B7C" />
          <rect x="10.5" y="26.2" width="2" height="2.6" fill="#14161A" />
          <rect x="18.5" y="26.2" width="2" height="2.6" fill="#14161A" />
          <rect x="7" y="34" width="2" height="3.6" fill="#BE6848" />
          <rect x="10.5" y="34" width="2" height="3.6" fill="#BE6848" />
          <rect x="17.5" y="34" width="2" height="3.6" fill="#BE6848" />
          <rect x="21" y="34" width="2" height="3.6" fill="#BE6848" />
        </g>
      </svg>
    );
  }

  if (variant === 'magnifier') {
    const tilt = Math.sin(time * 3.2) * 5;
    return (
      <svg
        width={size}
        height={size * 0.72}
        viewBox="0 0 38 28"
        fill="none"
        className={`pixelated ${className}`}
        aria-hidden="true"
      >
        <g transform={`translate(0, ${bob * 0.2})`}>
          <rect x="3" y="12" width="3" height="3" fill="#D67C5B" />
          <rect x="22" y="12" width="3" height="3" fill="#D67C5B" />
          <rect x="6" y="7" width="16" height="11" fill="#DE8564" />
          <rect x="6" y="7" width="16" height="1.4" fill="#EA9B7C" />
          <rect x="10" y="10.4" width="1.9" height="2.6" fill="#14161A" />
          <rect x="17" y="10.4" width="1.9" height="2.6" fill="#14161A" />
          <rect x="7" y="18" width="2" height="3.5" fill="#BE6848" />
          <rect x="10.5" y="18" width="2" height="3.5" fill="#BE6848" />
          <rect x="16" y="18" width="2" height="3.5" fill="#BE6848" />
          <rect x="19" y="18" width="2" height="3.5" fill="#BE6848" />
        </g>
        <g transform={`rotate(${tilt}, 28, 12)`}>
          <circle
            cx="29"
            cy="10"
            r="4.8"
            stroke="#A6BDD2"
            strokeWidth="1.9"
            fill="rgba(56,189,248,0.22)"
          />
          <line
            x1="25.8"
            y1="13.8"
            x2="23.2"
            y2="17"
            stroke="#A6BDD2"
            strokeWidth="2.3"
            strokeLinecap="square"
          />
        </g>
      </svg>
    );
  }

  if (variant === 'checker') {
    return (
      <svg
        width={size}
        height={size * 0.75}
        viewBox="0 0 38 28"
        fill="none"
        className={`pixelated ${className}`}
        aria-hidden="true"
      >
        <g opacity={blinkPhase === 0 ? 1 : 0.45}>
          <rect x="4" y="6" width="1.8" height="1.8" fill="#52C47B" />
          <rect x="5.8" y="7.8" width="1.8" height="1.8" fill="#52C47B" />
          <rect x="7.6" y="6" width="1.8" height="1.8" fill="#52C47B" />
          <rect x="9.4" y="4.2" width="1.8" height="1.8" fill="#52C47B" />
        </g>
        <g opacity={blinkPhase === 1 ? 1 : 0.4}>
          <rect x="28" y="4.5" width="1.8" height="1.8" fill="#E56B5D" />
          <rect x="31.6" y="4.5" width="1.8" height="1.8" fill="#E56B5D" />
          <rect x="29.8" y="6.3" width="1.8" height="1.8" fill="#E56B5D" />
          <rect x="28" y="8.1" width="1.8" height="1.8" fill="#E56B5D" />
          <rect x="31.6" y="8.1" width="1.8" height="1.8" fill="#E56B5D" />
        </g>
        <g transform={`translate(3, ${bob * 0.2})`}>
          <rect x="6" y="15" width="2.5" height="2.5" fill="#D67C5B" />
          <rect x="23.5" y="15" width="2.5" height="2.5" fill="#D67C5B" />
          <rect x="8.5" y="11" width="15" height="10" fill="#DE8564" />
          <rect x="8.5" y="11" width="15" height="1.2" fill="#EA9B7C" />
          <rect x="11.5" y="14" width="1.8" height="2.4" fill="#14161A" />
          <rect x="18.5" y="14" width="1.8" height="2.4" fill="#14161A" />
          <rect x="9.5" y="21" width="2" height="3" fill="#BE6848" />
          <rect x="13" y="21" width="2" height="3" fill="#BE6848" />
          <rect x="17" y="21" width="2" height="3" fill="#BE6848" />
          <rect x="20.5" y="21" width="2" height="3" fill="#BE6848" />
        </g>
      </svg>
    );
  }

  if (variant === 'visor') {
    return (
      <svg
        width={size}
        height={size * 0.72}
        viewBox="0 0 38 28"
        fill="none"
        className={`pixelated ${className}`}
        aria-hidden="true"
      >
        <g transform={`translate(2, ${bob * 0.2})`}>
          <rect x="4" y="13" width="3" height="3" fill="#D67C5B" />
          <rect x="25" y="13" width="3" height="3" fill="#D67C5B" />
          <rect x="7" y="8" width="18" height="11" fill="#DE8564" />
          <rect x="7" y="8" width="18" height="1.3" fill="#EA9B7C" />
          <rect x="11" y="11.5" width="2" height="2.5" fill="#14161A" />
          <rect x="17" y="7" width="11" height="9" rx="1.5" fill="#7D98B4" />
          <rect x="18.5" y="8.5" width="8" height="6" fill="#B3D0EC" />
          <rect x="23" y="9.8" width="2" height="2" fill="#FFFFFF" opacity="0.9" />
          <rect x="8.5" y="19" width="2" height="3.5" fill="#BE6848" />
          <rect x="12" y="19" width="2" height="3.5" fill="#BE6848" />
          <rect x="17.5" y="19" width="2" height="3.5" fill="#BE6848" />
          <rect x="21" y="19" width="2" height="3.5" fill="#BE6848" />
        </g>
      </svg>
    );
  }

  if (variant === 'question') {
    const qColor = blinkPhase === 0 ? '#F59E0B' : '#38BDF8';
    return (
      <svg
        width={size}
        height={size * 0.8}
        viewBox="0 0 36 30"
        fill="none"
        className={`pixelated ${className}`}
        aria-hidden="true"
      >
        <g transform={`translate(0, ${Math.sin(time * 3.5) * 0.9})`}>
          <rect x="15" y="3" width="6" height="1.8" fill={qColor} />
          <rect x="19.2" y="4.8" width="1.8" height="2.4" fill={qColor} />
          <rect x="16.8" y="7.2" width="2.4" height="1.8" fill={qColor} />
          <rect x="16.8" y="9" width="1.8" height="1.6" fill={qColor} />
          <rect x="16.8" y="11.8" width="1.8" height="1.8" fill={qColor} />
        </g>
        <g transform={`translate(2, ${bob * 0.2})`}>
          <rect x="5" y="19" width="2.8" height="2.8" fill="#D67C5B" />
          <rect x="24" y="19" width="2.8" height="2.8" fill="#D67C5B" />
          <rect x="7.8" y="15" width="16.4" height="10" fill="#DE8564" />
          <rect x="7.8" y="15" width="16.4" height="1.2" fill="#EA9B7C" />
          <rect x="11.5" y="18" width="1.8" height="2.4" fill="#14161A" />
          <rect x="18.5" y="18" width="1.8" height="2.4" fill="#14161A" />
          <rect x="9" y="25" width="2" height="3" fill="#BE6848" />
          <rect x="12.5" y="25" width="2" height="3" fill="#BE6848" />
          <rect x="17.5" y="25" width="2" height="3" fill="#BE6848" />
          <rect x="21" y="25" width="2" height="3" fill="#BE6848" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 38 30"
      fill="none"
      className={`pixelated ${className}`}
      aria-hidden="true"
    >
      <g transform={`translate(1, ${bob * 0.2})`}>
        <rect x="3" y="15" width="3" height="3" fill="#D67C5B" />
        <rect x="24" y="15" width="3" height="3" fill="#D67C5B" />
        <rect x="6" y="10" width="18" height="11" fill="#DE8564" />
        <rect x="6" y="10" width="18" height="1.3" fill="#EA9B7C" />
        <rect x="10" y="13.5" width="2" height="2.5" fill="#14161A" />
        <rect x="18" y="13.5" width="2" height="2.5" fill="#14161A" />
        <rect x="7.5" y="21" width="2" height="3.5" fill="#BE6848" />
        <rect x="11" y="21" width="2" height="3.5" fill="#BE6848" />
        <rect x="17" y="21" width="2" height="3.5" fill="#BE6848" />
        <rect x="20.5" y="21" width="2" height="3.5" fill="#BE6848" />
      </g>
      <g transform={`rotate(${Math.sin(time * 4) * 8}, 29, 14)`}>
        <rect x="28.5" y="9" width="2.2" height="8.5" fill="#A5BCD1" />
        <rect x="26.5" y="6.5" width="6.2" height="3.2" fill="#C4DAEE" />
        <rect x="28.5" y="6.5" width="2.2" height="1.8" fill="#16191E" />
      </g>
    </svg>
  );
};
