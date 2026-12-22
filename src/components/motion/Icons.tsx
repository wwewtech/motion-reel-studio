import React, { useId } from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/** Exact official Anthropic Claude starburst SVG path (source: @lobehub/icons-static-svg claude-color.svg / simple-icons siClaude) */
const OFFICIAL_CLAUDE_PATH =
  'M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z';

/** Exact official OpenAI Codex scalloped rosette + `>_` path (source: @lobehub/icons-static-svg codex.svg) */
const OFFICIAL_CODEX_PATH =
  'M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z';

/**
 * Authentic Anthropic Claude Code icon matching Video 1 & Video 2 1-to-1:
 * Pure white squircle tile with the exact official Anthropic Claude starburst (#D97757).
 */
export const ClaudeStarburstIcon: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10.5" fill="#FFFFFF" />
    <g transform="translate(6 6) scale(1.16667)">
      <path d={OFFICIAL_CLAUDE_PATH} fill="#D97757" fillRule="nonzero" />
    </g>
  </svg>
);

/**
 * Bare official Anthropic Claude starburst (no white tile) for Video 2 "Ответ Anthropic" card.
 */
export const ClaudeStarburstGlyph: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d={OFFICIAL_CLAUDE_PATH} fill="#D97757" fillRule="nonzero" />
  </svg>
);

/**
 * Authentic OpenAI Codex App icon using the exact official scalloped rosette + `>_` glyph.
 */
export const CodexKnotIcon: React.FC<IconProps> = ({ size = 34, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 26 26"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* White interior backing behind the `>_` cutout */}
    <circle cx="13" cy="13" r="8.2" fill="#FFFFFF" />
    <g transform="translate(1 1)">
      <path
        d={OFFICIAL_CODEX_PATH}
        fill="#0A0B0F"
        fillRule="evenodd"
        clipRule="evenodd"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="0.72"
      />
    </g>
  </svg>
);

/** Glossy 3D Apple/Fluent blue square keycap badge (1..5) */
export const BlueKeycapBadge: React.FC<{ num: number; size?: number; className?: string }> = ({
  num,
  size = 64,
  className = '',
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.24,
      background:
        'radial-gradient(110% 95% at 28% 12%, #8BC6FF 0%, #4C94FA 42%, #2B6CE0 84%, #1E54BF 100%)',
      boxShadow:
        '0 14px 28px rgba(14, 58, 152, 0.5), 0 3px 8px rgba(0,0,0,0.35), inset 0 2px 2px rgba(255, 255, 255, 0.55), inset 0 -4px 7px rgba(14, 42, 112, 0.55)',
    }}
    className={`inline-flex items-center justify-center font-extrabold text-white select-none relative overflow-hidden ${className}`}
  >
    <span
      style={{
        position: 'absolute',
        inset: '2px 4px auto 4px',
        height: '38%',
        borderRadius: size * 0.18,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 100%)',
        pointerEvents: 'none',
      }}
    />
    <span
      style={{
        fontSize: size * 0.56,
        lineHeight: 1,
        textShadow: '0 2px 5px rgba(10,32,88,0.45)',
        position: 'relative',
      }}
    >
      {num}
    </span>
  </div>
);

/** 3D Volumetric Flying Leather Wallet with Golden Wings & Dollar Note (Scene 2) */
export const WingedWalletIcon: React.FC<{ size?: number; time?: number; className?: string }> = ({
  size = 116,
  time = 0,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const flap = Math.sin(time * 9) * 8;
  const hover = Math.sin(time * 3.8) * 4;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      style={{
        transform: `translateY(${hover}px)`,
        filter: 'drop-shadow(0 14px 20px rgba(0,0,0,0.45))',
      }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`walBody_${uid}`} cx="32%" cy="22%" r="85%">
          <stop offset="0%" stopColor="#EC9B58" />
          <stop offset="48%" stopColor="#C86F33" />
          <stop offset="100%" stopColor="#7C3C16" />
        </radialGradient>
        <linearGradient
          id={`walWingL_${uid}`}
          x1="8"
          y1="30"
          x2="54"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFE6B0" />
          <stop offset="55%" stopColor="#F1AB52" />
          <stop offset="100%" stopColor="#C97328" />
        </linearGradient>
        <linearGradient
          id={`walWingR_${uid}`}
          x1="76"
          y1="60"
          x2="108"
          y2="112"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFE6B2" />
          <stop offset="55%" stopColor="#EE9E44" />
          <stop offset="100%" stopColor="#BC6820" />
        </linearGradient>
      </defs>

      {/* Left feathered wing */}
      <g transform={`rotate(${flap}, 48, 52)`}>
        <path
          d="M 48 52 C 33 34, 16 30, 6 38 C 15 44, 19 48, 12 53 C 23 55, 29 56, 24 62 C 35 61, 44 59, 50 55 Z"
          fill={`url(#walWingL_${uid})`}
          stroke="#A65A1E"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <path
          d="M 15 41 C 26 44, 36 48, 44 51 M 19 50 C 28 52, 36 53, 44 54"
          stroke="#FFF4D4"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* Right fluttering golden wing / ribbon */}
      <g transform={`rotate(${-flap * 0.75}, 82, 74)`}>
        <path
          d="M 78 62 L 104 78 C 109 88, 103 104, 96 112 C 88 102, 78 92, 72 80 Z"
          fill={`url(#walWingR_${uid})`}
          stroke="#A65A1E"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <path
          d="M 83 72 L 96 94"
          stroke="#FFF4D4"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>

      {/* 3D Tilted Leather Wallet with embossed $ coin */}
      <g transform="rotate(42, 66, 58)">
        {/* Back leather flap */}
        <rect x="33" y="26" width="64" height="52" rx="12" fill="#8C451A" />
        {/* Front 3D leather body */}
        <rect
          x="36"
          y="30"
          width="62"
          height="50"
          rx="11"
          fill={`url(#walBody_${uid})`}
          stroke="#F5BA7B"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        {/* Specular top edge */}
        <path
          d="M 44 32 H 90"
          stroke="#FFE0B5"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.42"
        />
        {/* Leather clasp strap */}
        <rect
          x="68"
          y="45"
          width="32"
          height="19"
          rx="6"
          fill="#9E5120"
          stroke="#6E3310"
          strokeWidth="1.4"
        />
        <circle cx="77" cy="54.5" r="4" fill="#FFD188" />
        <circle cx="76" cy="53.5" r="1.4" fill="#FFF7E2" />
        {/* Embossed $ emblem */}
        <circle
          cx="54"
          cy="55"
          r="11"
          fill="#A65622"
          fillOpacity="0.45"
          stroke="#FAD09A"
          strokeWidth="1.6"
          strokeOpacity="0.7"
        />
        <text
          x="54"
          y="60"
          textAnchor="middle"
          fill="#FFE6BF"
          fontSize="14"
          fontWeight="800"
          fontFamily="Manrope, sans-serif"
        >
          $
        </text>
      </g>
    </svg>
  );
};

/** 3D Volumetric Spiral Notepad (Scene 4) */
export const SpiralNotepadIcon: React.FC<IconProps> = ({ size = 48, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(15,40,100,0.4))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`pad_${uid}`}
          x1="10"
          y1="9"
          x2="42"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="55%" stopColor="#B8D7FF" />
          <stop offset="100%" stopColor="#77B2FC" />
        </linearGradient>
      </defs>
      <rect
        x="11"
        y="10"
        width="30"
        height="36"
        rx="5.5"
        fill={`url(#pad_${uid})`}
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="1"
      />
      <path d="M 33 46 L 41 38 H 35 C 33.9 38, 33 38.9, 33 40 Z" fill="#4683E6" />
      {[15, 21.5, 28, 34.5].map((x) => (
        <rect
          key={x}
          x={x}
          y="6"
          width="3.2"
          height="7.5"
          rx="1.6"
          fill="#B6CEE8"
          stroke="#5382BE"
          strokeWidth="0.8"
        />
      ))}
      <rect x="16" y="19" width="20" height="2.8" rx="1.4" fill="#3B78E2" opacity="0.7" />
      <rect x="16" y="25.5" width="20" height="2.8" rx="1.4" fill="#3B78E2" opacity="0.7" />
      <rect x="16" y="32" width="14" height="2.8" rx="1.4" fill="#3B78E2" opacity="0.7" />
    </svg>
  );
};

/** 3D Glossy Blue Laptop (Scene 4) */
export const BlueLaptopIcon: React.FC<IconProps> = ({ size = 52, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 58 50"
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(15,45,110,0.45))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`lapSc_${uid}`}
          x1="12"
          y1="10"
          x2="46"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#B8DCFF" />
          <stop offset="50%" stopColor="#5CA5FF" />
          <stop offset="100%" stopColor="#2A6CE2" />
        </linearGradient>
        <linearGradient
          id={`lapBs_${uid}`}
          x1="3"
          y1="35"
          x2="55"
          y2="43"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#CFE6FF" />
          <stop offset="100%" stopColor="#5D9EF8" />
        </linearGradient>
      </defs>
      <rect
        x="10"
        y="8"
        width="38"
        height="26"
        rx="4.5"
        fill="#2966D6"
        stroke="#8BC3FF"
        strokeWidth="1.8"
      />
      <rect x="13" y="11" width="32" height="20" rx="2.4" fill={`url(#lapSc_${uid})`} />
      {/* Glossy diagonal glass sheen */}
      <path d="M 14 12 L 29 12 L 19 30 L 14 30 Z" fill="white" opacity="0.22" />
      <path
        d="M 5 35 L 53 35 L 56.5 41.5 C 57 42.6, 56.2 43.5, 55 43.5 L 3 43.5 C 1.8 43.5, 1 42.6, 1.5 41.5 Z"
        fill={`url(#lapBs_${uid})`}
      />
      <rect x="23" y="38.5" width="12" height="2.2" rx="1.1" fill="#285CC4" opacity="0.6" />
    </svg>
  );
};

/** 3D Glossy Blue Square Refresh Keycap (Scenes 6, 9, 31) */
export const RefreshSquareIcon: React.FC<IconProps> = ({ size = 54, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 18px rgba(24,78,195,0.45))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`ref_${uid}`} cx="28%" cy="18%" r="86%">
          <stop offset="0%" stopColor="#8CC7FF" />
          <stop offset="48%" stopColor="#468DF7" />
          <stop offset="100%" stopColor="#2058CC" />
        </radialGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="54"
        height="54"
        rx="14"
        fill={`url(#ref_${uid})`}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.2"
      />
      <path d="M 11 6 H 49" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      <path
        d="M 19 29 A 11 11 0 0 1 37.5 21.5 M 41 31 A 11 11 0 0 1 22.5 38.5"
        stroke="white"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path d="M 38.5 15.5 L 40 23.5 L 32 23 Z" fill="white" />
      <path d="M 21.5 44.5 L 20 36.5 L 28 37 Z" fill="white" />
    </svg>
  );
};

/** 3D Volumetric Orange Caterpillar Bug (Scenes 6, 19) */
export const CaterpillarBugIcon: React.FC<IconProps> = ({ size = 50, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.42))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`cat_${uid}`} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFC886" />
          <stop offset="48%" stopColor="#F18E3B" />
          <stop offset="100%" stopColor="#B85314" />
        </radialGradient>
      </defs>
      {/* Antennae */}
      <path
        d="M 18 17 C 16 10, 12 9, 10 11"
        stroke="#E88435"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 23 15 C 24 8, 28 7, 30 9.5"
        stroke="#E88435"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="10" cy="11" r="2" fill="#FFB86B" />
      <circle cx="30" cy="9.5" r="2" fill="#FFB86B" />
      {/* Tiny feet */}
      <path
        d="M 28 42 L 27 46 M 35 42 L 35 46 M 42 42 L 43 46"
        stroke="#B65618"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* 3D spherical body segments */}
      <circle cx="41" cy="36" r="7" fill={`url(#cat_${uid})`} />
      <circle cx="32.5" cy="36" r="7.6" fill={`url(#cat_${uid})`} />
      <circle cx="25.5" cy="29.5" r="7.8" fill={`url(#cat_${uid})`} />
      <circle cx="20" cy="21.5" r="8.4" fill={`url(#cat_${uid})`} />
      {/* Cute glossy eyes */}
      <circle cx="17.2" cy="20.5" r="1.7" fill="#1D120B" />
      <circle cx="22.2" cy="21" r="1.7" fill="#1D120B" />
      <circle cx="16.7" cy="19.9" r="0.6" fill="white" />
      <circle cx="21.7" cy="20.4" r="0.6" fill="white" />
    </svg>
  );
};

/** 3D Blue Pencil (Scene 6) */
export const BluePencilIcon: React.FC<IconProps> = ({ size = 50, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 54 54"
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(15,50,120,0.4))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`pen_${uid}`}
          x1="8"
          y1="19"
          x2="38"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#92C8FF" />
          <stop offset="50%" stopColor="#458DF7" />
          <stop offset="100%" stopColor="#215CD0" />
        </linearGradient>
      </defs>
      <g transform="rotate(-45, 27, 27)">
        <rect x="9" y="20" width="29" height="13" rx="3" fill={`url(#pen_${uid})`} />
        <rect x="9" y="20" width="29" height="3.5" rx="1.5" fill="white" opacity="0.28" />
        <rect x="35" y="20" width="7" height="13" rx="2.5" fill="#9BD0FF" />
        <path d="M 9 20 L 2 26.5 L 9 33 Z" fill="#D4E8FF" />
        <path d="M 4.4 24.2 L 2 26.5 L 4.4 28.8 Z" fill="#1E52B8" />
      </g>
    </svg>
  );
};

/** 3D Pillowy Volumetric Blue Speech Bubble (Scenes 7, 19, 23) */
export const SpeechBubbleIcon: React.FC<IconProps> = ({ size = 54, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 56"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 18px rgba(20,65,160,0.45))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`bub_${uid}`} cx="32%" cy="22%" r="82%">
          <stop offset="0%" stopColor="#D6ECFF" />
          <stop offset="42%" stopColor="#77B9FF" />
          <stop offset="82%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#215AC7" />
        </radialGradient>
      </defs>
      <path
        d="M 30 8 C 15.8 8, 5.5 16.4, 5.5 27 C 5.5 32.3, 8.4 37.1, 13.1 40.4 C 12.6 44.1, 10.8 47.2, 9 48.6 C 14 48.3, 18.8 46.2, 21.8 44.2 C 24.4 45.1, 27.1 45.6, 30 45.6 C 44.2 45.6, 54.5 37.2, 54.5 27 C 54.5 16.4, 44.2 8, 30 8 Z"
        fill={`url(#bub_${uid})`}
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1"
      />
      <ellipse cx="22.5" cy="17.5" rx="10.5" ry="4.5" fill="white" opacity="0.34" />
    </svg>
  );
};

/** 3D Document with Glossy Blue Pencil (Scene 7) */
export const DocPencilIcon: React.FC<IconProps> = ({ size = 52, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 58 58"
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(15,45,110,0.4))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`dp_${uid}`}
          x1="11"
          y1="8"
          x2="45"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5F9FF" />
          <stop offset="100%" stopColor="#BFD9FA" />
        </linearGradient>
      </defs>
      <path
        d="M 11 8 C 11 6.3, 12.3 5, 14 5 H 34 L 45 16 V 49 C 45 50.7, 43.7 52, 42 52 H 14 C 12.3 52, 11 50.7, 11 49 Z"
        fill={`url(#dp_${uid})`}
      />
      <path d="M 34 5 L 45 16 H 36 C 34.9 16, 34 15.1, 34 14 Z" fill="#89B9F5" />
      <rect x="17" y="22" width="20" height="3" rx="1.5" fill="#7EA8DE" />
      <rect x="17" y="29" width="16" height="3" rx="1.5" fill="#7EA8DE" />
      <rect x="17" y="36" width="12" height="3" rx="1.5" fill="#7EA8DE" />
      <g transform="translate(24 23) rotate(-40)">
        <rect
          x="0"
          y="10"
          width="24"
          height="8"
          rx="2.2"
          fill="#3B82F6"
          stroke="#93C5FD"
          strokeWidth="1"
        />
        <path d="M 0 10 L -6 14 L 0 18 Z" fill="#BFDBFE" />
      </g>
    </svg>
  );
};

/** Crisp 3D Orange Bullseye Target (Scenes 8, 19) */
export const TargetIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 34 34"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="15.5" cy="18.5" r="11.5" fill="#F08A3C" />
    <circle cx="15.5" cy="18.5" r="7.8" fill="#181C22" />
    <circle cx="15.5" cy="18.5" r="4.4" fill="#FFAA5E" />
    <path
      d="M 16.5 17.5 L 28 6 M 23 6 H 28 V 11"
      stroke="#FFD09B"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Crisp 3D Blue Gear (Scene 8) */
export const GearIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`gr_${uid}`} cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#8CC7FF" />
          <stop offset="100%" stopColor="#3578E8" />
        </radialGradient>
      </defs>
      <g transform="translate(17 17)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect
            key={deg}
            x="-3"
            y="-13.2"
            width="6"
            height="5.4"
            rx="1.6"
            fill={`url(#gr_${uid})`}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="9.4" fill={`url(#gr_${uid})`} />
        <circle r="4.4" fill="#181C22" />
      </g>
    </svg>
  );
};

/** 3D Orange Stop / Minus Circle (Scene 8) */
export const MinusOrangeIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 34 34"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="17" cy="17" r="12" fill="#EE8736" />
    <rect x="10" y="15.1" width="14" height="3.8" rx="1.9" fill="#FFF7ED" />
  </svg>
);

/** Soft Green Checkmark Circle (Scenes 8, 14, 16, 21) */
export const GreenCheckIcon: React.FC<IconProps> = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="14" cy="14" r="12" fill="#73CA8A" />
    <path
      d="M 8.6 14.3 L 12.1 17.9 L 19.5 10.4"
      stroke="#102116"
      strokeWidth="2.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Outlined Question-Mark Circle (Scene 8) */
export const QuestionCircleIcon: React.FC<IconProps> = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="14" cy="14" r="11.2" stroke="rgba(255,255,255,0.42)" strokeWidth="1.8" />
    <path
      d="M 11.4 11.2 C 11.4 9.7, 12.5 8.7, 14.1 8.7 C 15.7 8.7, 16.8 9.6, 16.8 11 C 16.8 12.2, 15.8 12.8, 14.8 13.4 C 14.1 13.8, 13.8 14.2, 13.8 15.2"
      stroke="rgba(255,255,255,0.68)"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="13.8" cy="18.6" r="1.2" fill="rgba(255,255,255,0.68)" />
  </svg>
);

/** Crisp macOS-style Pointer Cursor (Scenes 10, 11) */
export const MouseCursorIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.45))' }}
    className={className}
    aria-hidden="true"
  >
    <path
      d="M 5 3 L 5 22 L 10.4 17.2 L 14.4 24.5 L 17.5 22.8 L 13.5 15.6 L 20.5 15.2 Z"
      fill="#FFFFFF"
      stroke="#111317"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

/** Authentic Telegram Official Paper Plane Badge */
export const TelegramPlaneIcon: React.FC<IconProps> = ({ size = 26, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`tg_${uid}`}
          x1="16"
          y1="0"
          x2="16"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#37AEE2" />
          <stop offset="100%" stopColor="#1E96C8" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="15.5" fill={`url(#tg_${uid})`} />
      <path
        d="M 23.1 9.6 L 7.6 15.6 C 6.9 15.9 6.9 16.7 7.5 16.9 L 11.4 18.1 L 20.6 12.3 C 21 12.0 21.4 12.2 21.1 12.5 L 13.7 19.2 L 13.4 23.1 C 13.8 23.1 14 22.9 14.2 22.7 L 16.2 20.8 L 20.3 23.8 C 21.1 24.2 21.6 24 21.8 23.1 L 24.5 10.7 C 24.7 9.7 24.1 9.2 23.1 9.6 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

/** 3D Volumetric Sculpted Blue Brain matching Video 1 Scene 12 1-to-1 */
export const BlueBrainIcon: React.FC<IconProps> = ({ size = 122, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 0.92}
      viewBox="0 0 132 120"
      fill="none"
      style={{ filter: 'drop-shadow(0 16px 26px rgba(20,66,175,0.48))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`brMain_${uid}`} cx="34%" cy="22%" r="78%">
          <stop offset="0%" stopColor="#A9D6FF" />
          <stop offset="38%" stopColor="#5CA4FA" />
          <stop offset="76%" stopColor="#2F72E5" />
          <stop offset="100%" stopColor="#1A47AD" />
        </radialGradient>
        <radialGradient id={`brLobe_${uid}`} cx="36%" cy="25%" r="72%">
          <stop offset="0%" stopColor="#C3E3FF" />
          <stop offset="55%" stopColor="#63AAFB" />
          <stop offset="100%" stopColor="#2C6CDC" />
        </radialGradient>
      </defs>
      {/* Brain stem */}
      <path d="M 68 84 L 78 82 L 80 100 C 80 105, 72 106, 70 100 Z" fill="#255AC4" />
      {/* Sculpted plump brain silhouette */}
      <path
        d="M 41 81 C 19 80, 12 61, 18 44 C 20 26, 36 14, 56 15 C 69 10, 92 15, 103 30 C 117 37, 119 60, 108 74 C 103 84, 90 90, 78 87 C 66 89, 53 86, 41 81 Z"
        fill={`url(#brMain_${uid})`}
      />
      {/* Volumetric inner cortical pillows */}
      <ellipse cx="46" cy="36" rx="18" ry="13" fill={`url(#brLobe_${uid})`} opacity="0.6" />
      <ellipse cx="78" cy="34" rx="19" ry="13" fill={`url(#brLobe_${uid})`} opacity="0.55" />
      <ellipse cx="92" cy="58" rx="17" ry="14" fill={`url(#brLobe_${uid})`} opacity="0.45" />
      {/* Deep organic sulci folds */}
      <path
        d="M 30 47 C 37 37, 50 37, 55 46 M 53 28 C 64 23, 79 27, 81 39 M 65 50 C 76 44, 91 48, 96 59 M 34 65 C 45 70, 58 67, 65 59 M 74 72 C 84 75, 95 72, 99 64"
        stroke="#1C48AA"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.58"
      />
      {/* Specular glossy ridge highlights */}
      <path
        d="M 33 43 C 40 35, 51 35, 55 42 M 55 26 C 65 21, 79 25, 81 35 M 68 47 C 77 42, 89 45, 93 54"
        stroke="#D8EEFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.58"
      />
    </svg>
  );
};

/** 3D Orange Warning Triangle (Scene 13) */
export const WarningTriangleIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M 16 4.5 L 29 26.5 H 3 Z"
      fill="#F2903D"
      stroke="#F2903D"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <rect x="14.7" y="12.5" width="2.6" height="7.5" rx="1.3" fill="#181C22" />
    <circle cx="16" cy="23.2" r="1.5" fill="#181C22" />
  </svg>
);

/** 3D Volumetric Glossy Blue Clipboard (Scene 14) */
export const BlueClipboardIcon: React.FC<IconProps> = ({ size = 90, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 84 98"
      fill="none"
      style={{ filter: 'drop-shadow(0 12px 22px rgba(18,62,165,0.45))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`clp_${uid}`}
          x1="8"
          y1="14"
          x2="76"
          y2="92"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#77BCFF" />
          <stop offset="52%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#2056C4" />
        </linearGradient>
        <linearGradient
          id={`clpPg_${uid}`}
          x1="18"
          y1="24"
          x2="66"
          y2="84"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EDF5FF" />
          <stop offset="100%" stopColor="#B8D7FD" />
        </linearGradient>
      </defs>
      <rect
        x="8"
        y="14"
        width="68"
        height="78"
        rx="12"
        fill={`url(#clp_${uid})`}
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.2"
      />
      <rect x="17" y="25" width="50" height="59" rx="5" fill={`url(#clpPg_${uid})`} />
      <rect
        x="27"
        y="7"
        width="30"
        height="15"
        rx="5.5"
        fill="#90C7FF"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1"
      />
      <circle cx="42" cy="14" r="3.4" fill="#2155C2" />
      <rect x="25" y="36" width="34" height="4.2" rx="2.1" fill="#4B8AF0" />
      <rect x="25" y="47" width="34" height="4.2" rx="2.1" fill="#4B8AF0" />
      <rect x="25" y="58" width="26" height="4.2" rx="2.1" fill="#4B8AF0" />
      <rect x="25" y="69" width="19" height="4.2" rx="2.1" fill="#4B8AF0" />
    </svg>
  );
};

/** 3D Blue Puzzle Piece (Scene 17) */
export const PuzzleIcon: React.FC<IconProps> = ({ size = 68, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 18px rgba(18,62,165,0.42))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`puz_${uid}`} cx="32%" cy="24%" r="80%">
          <stop offset="0%" stopColor="#8CC7FF" />
          <stop offset="50%" stopColor="#458EF7" />
          <stop offset="100%" stopColor="#2157C8" />
        </radialGradient>
      </defs>
      <g transform="rotate(-18, 36, 36)">
        <path
          d="M 18 18 H 29 C 29 12, 39 12, 39 18 H 52 V 29 C 58 29, 58 39, 52 39 V 52 H 39 C 39 46, 29 46, 29 52 H 18 V 39 C 24 39, 24 29, 18 29 Z"
          fill={`url(#puz_${uid})`}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
};

/** 3D Blue Triangular Set-Square Ruler (Scene 17) */
export const SetSquareIcon: React.FC<IconProps> = ({ size = 68, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 18px rgba(18,62,165,0.42))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`rul_${uid}`}
          x1="12"
          y1="10"
          x2="60"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8BC6FF" />
          <stop offset="52%" stopColor="#458EF7" />
          <stop offset="100%" stopColor="#2158C8" />
        </linearGradient>
      </defs>
      <path
        d="M 15 10 L 62 57 C 63.6 58.6, 62.5 61, 60.2 61 H 15 C 13.2 61, 12 59.8, 12 58 V 12 C 12 9.8, 13.6 8.6, 15 10 Z M 24 31 V 49 H 42 Z"
        fill={`url(#rul_${uid})`}
        fillRule="evenodd"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1"
      />
      {[18, 25, 32, 39, 46, 53].map((y) => (
        <rect key={y} x="12" y={y} width="5" height="2" fill="#183F8E" opacity="0.65" />
      ))}
    </svg>
  );
};

/** 3D Frosted Translucent Sapphire Hourglass matching Video 1 Scene 18 1-to-1 */
export const BlueHourglassIcon: React.FC<{
  size?: number;
  progress?: number;
  className?: string;
}> = ({ size = 114, progress = 0.45, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 1.28}
      viewBox="0 0 104 134"
      fill="none"
      style={{ filter: 'drop-shadow(0 18px 28px rgba(24,80,205,0.48))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`hgG_${uid}`}
          x1="18"
          y1="18"
          x2="86"
          y2="114"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8EC7FF" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#3B82F6" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#6BB4FF" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient
          id={`hgC_${uid}`}
          x1="12"
          y1="0"
          x2="92"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#316DD8" />
          <stop offset="30%" stopColor="#99CEFF" />
          <stop offset="55%" stopColor="#D6ECFF" />
          <stop offset="82%" stopColor="#4F96F7" />
          <stop offset="100%" stopColor="#265CC4" />
        </linearGradient>
        <radialGradient id={`hgS_${uid}`} cx="44%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#E6F4FF" />
          <stop offset="65%" stopColor="#96C9FF" />
          <stop offset="100%" stopColor="#5DA3FA" />
        </radialGradient>
      </defs>
      {/* Glass bulbs */}
      <path
        d="M 20 19 H 84 C 84 46, 62 58, 57 67 C 62 76, 84 88, 84 115 H 20 C 20 88, 42 76, 47 67 C 42 58, 20 46, 20 19 Z"
        fill={`url(#hgG_${uid})`}
        stroke="#A4D3FF"
        strokeWidth="2.4"
      />
      {/* Upper glowing sand */}
      <path
        d={`M ${27 + progress * 10} ${35 + progress * 14} H ${77 - progress * 10} C 73 50, 58 58, 52 63 C 46 58, 31 50, ${27 + progress * 10} ${35 + progress * 14} Z`}
        fill={`url(#hgS_${uid})`}
        opacity="0.94"
      />
      {/* Falling fine stream */}
      <line
        x1="52"
        y1="64"
        x2="52"
        y2="110"
        stroke="#D8EEFF"
        strokeWidth="2.6"
        strokeDasharray="4 3"
      />
      {/* Bottom sculpted sand mound */}
      <path
        d={`M 26 111 Q 52 ${100 - progress * 19} 78 111 Z`}
        fill={`url(#hgS_${uid})`}
        opacity="0.96"
      />
      {/* Bright specular glass curves */}
      <path
        d="M 28 26 C 29 40, 37 49, 43 56"
        stroke="white"
        strokeWidth="3.6"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M 73 103 C 76 94, 73 84, 63 76"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Beveled 3D end caps */}
      <rect
        x="13"
        y="10"
        width="78"
        height="11"
        rx="5.5"
        fill={`url(#hgC_${uid})`}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1"
      />
      <rect
        x="13"
        y="113"
        width="78"
        height="11"
        rx="5.5"
        fill={`url(#hgC_${uid})`}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1"
      />
    </svg>
  );
};

/** 3D Glossy macOS Blue Folder (Scenes 20, 29, 31) */
export const BlueFolderIcon: React.FC<IconProps> = ({ size = 66, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 0.86}
      viewBox="0 0 72 62"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 18px rgba(18,62,165,0.45))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`fb_${uid}`}
          x1="6"
          y1="6"
          x2="64"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#5AA5FF" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient
          id={`ff_${uid}`}
          x1="6"
          y1="18"
          x2="66"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9ED2FF" />
          <stop offset="45%" stopColor="#58A2FC" />
          <stop offset="100%" stopColor="#2B6FE4" />
        </linearGradient>
      </defs>
      <path
        d="M 6 12 C 6 8.5, 8.8 6, 12 6 H 27 L 33 14 H 60 C 63.3 14, 66 16.7, 66 20 V 50 C 66 53.3, 63.3 56, 60 56 H 12 C 8.7 56, 6 53.3, 6 50 Z"
        fill={`url(#fb_${uid})`}
      />
      <rect
        x="6"
        y="18"
        width="60"
        height="38"
        rx="7"
        fill={`url(#ff_${uid})`}
        stroke="rgba(255,255,255,0.38)"
        strokeWidth="1"
      />
      <path
        d="M 12 20.5 H 60"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
};

/** 3D Orange Pushpin (Scene 20) */
export const PushpinIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(42, 14, 14)">
      <rect x="9.5" y="3.5" width="9" height="3.8" rx="1.6" fill="#FFB366" />
      <path d="M 11.2 7.3 H 16.8 L 18.4 14 H 9.6 Z" fill="#E87C2D" />
      <rect x="8" y="13.5" width="12" height="3.2" rx="1.6" fill="#F59646" />
      <path d="M 13.1 16.7 H 14.9 L 14 25.5 Z" fill="#CFD8E3" />
    </g>
  </svg>
);

/** 3D Blue Chain Link (Scene 21) */
export const ChainLinkIcon: React.FC<IconProps> = ({ size = 32, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 34 34"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(-45, 17, 17)" stroke="#4C95FA" strokeWidth="3.8" strokeLinecap="round">
      <rect x="4" y="11" width="14" height="12" rx="6" />
      <rect x="16" y="11" width="14" height="12" rx="6" stroke="#85C3FF" />
    </g>
  </svg>
);

/** 3D Blue Braided Infinity/Figure-8 Rope Knot (Scenes 22, 31) */
export const BraidedKnotIcon: React.FC<IconProps> = ({ size = 94, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{ filter: 'drop-shadow(0 12px 20px rgba(20,66,175,0.45))' }}
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(-42, 50, 50)">
      <path
        d="M 12 50 H 24 C 24 34, 44 34, 50 50 C 56 66, 76 66, 76 50 C 76 34, 56 34, 50 50 C 44 66, 24 66, 24 50"
        stroke="#225AC9"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 8 50 H 24 C 24 34, 44 34, 50 50 C 56 66, 76 66, 76 50 C 76 34, 56 34, 50 50 C 44 66, 24 66, 24 50 M 76 50 H 92"
        stroke="#7CC0FF"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path d="M 8 50 H 24 M 76 50 H 92" stroke="#4F96F7" strokeWidth="9.5" strokeLinecap="round" />
    </g>
  </svg>
);

/** 3D Blue Receipt / Logs Icon (Scenes 24, 26) */
export const ReceiptIcon: React.FC<IconProps> = ({ size = 44, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 54"
      fill="none"
      style={{ filter: 'drop-shadow(0 6px 12px rgba(15,45,110,0.4))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`rec_${uid}`}
          x1="9"
          y1="6"
          x2="39"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#CBE4FF" />
          <stop offset="100%" stopColor="#589CF9" />
        </linearGradient>
      </defs>
      <path
        d="M 9 6 H 39 V 48 L 34 44 L 29 48 L 24 44 L 19 48 L 14 44 L 9 48 Z"
        fill={`url(#rec_${uid})`}
      />
      <rect x="14" y="14" width="20" height="3.2" rx="1.6" fill="#2052B5" opacity="0.6" />
      <rect x="14" y="21.5" width="20" height="3.2" rx="1.6" fill="#2052B5" opacity="0.6" />
      <rect x="14" y="29" width="13" height="3.2" rx="1.6" fill="#2052B5" opacity="0.6" />
    </svg>
  );
};

/** Glowing 3D Orange Token Coin (Scene 24) */
export const TokenCoinIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`cn_${uid}`} cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFD28A" />
          <stop offset="52%" stopColor="#F09138" />
          <stop offset="100%" stopColor="#C45D18" />
        </radialGradient>
      </defs>
      <circle cx="14" cy="14" r="11.5" fill={`url(#cn_${uid})`} />
      <circle cx="14" cy="14" r="8.2" stroke="#FFE3B3" strokeWidth="1.4" opacity="0.7" />
    </svg>
  );
};

/** 3D Metallic Blue Balance Scales (Scene 25) */
export const BalanceScalesIcon: React.FC<{ size?: number; tilt?: number; className?: string }> = ({
  size = 56,
  tilt = 0,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 16px rgba(18,62,165,0.42))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`sc_${uid}`}
          x1="16"
          y1="10"
          x2="48"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9CD1FF" />
          <stop offset="52%" stopColor="#4A92F8" />
          <stop offset="100%" stopColor="#2158C8" />
        </linearGradient>
      </defs>
      <rect x="30" y="11" width="4.4" height="40" rx="2.2" fill={`url(#sc_${uid})`} />
      <path
        d="M 16 52 H 48 C 49.5 52, 50 56.5, 48 56.5 H 16 C 14 56.5, 14.5 52, 16 52 Z"
        fill={`url(#sc_${uid})`}
      />
      <g transform={`rotate(${tilt}, 32, 15)`}>
        <rect x="9" y="13.2" width="46" height="3.6" rx="1.8" fill="#8BC6FF" />
        <circle cx="32" cy="15" r="3.8" fill="#C4E3FF" />
        <path d="M 14 16.5 L 7.5 34 H 20.5 Z" stroke="#85C2FF" strokeWidth="1.9" fill="none" />
        <path d="M 5 34 H 23 C 21.8 40, 6.2 40, 5 34 Z" fill={`url(#sc_${uid})`} />
        <path d="M 50 16.5 L 43.5 34 H 56.5 Z" stroke="#85C2FF" strokeWidth="1.9" fill="none" />
        <path d="M 41 34 H 59 C 57.8 40, 42.2 40, 41 34 Z" fill={`url(#sc_${uid})`} />
      </g>
    </svg>
  );
};

/** 3D Blue Checkbox with Crisp White Check (Scene 26) */
export const CheckboxCheckedIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`cb_${uid}`} cx="30%" cy="20%" r="85%">
          <stop offset="0%" stopColor="#85C3FF" />
          <stop offset="52%" stopColor="#438BF7" />
          <stop offset="100%" stopColor="#2159C8" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="26" height="26" rx="7.5" fill={`url(#cb_${uid})`} />
      <path
        d="M 8.5 15.3 L 13 19.8 L 21.5 10.8"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** 3D Markdown Document Icon with Crisp [M↓] Badge (Scenes 28, 30) */
export const MarkdownDocIcon: React.FC<IconProps> = ({ size = 80, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 86 94"
      fill="none"
      style={{ filter: 'drop-shadow(0 12px 22px rgba(15,45,110,0.45))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`md_${uid}`}
          x1="10"
          y1="4"
          x2="66"
          y2="82"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EAF3FF" />
          <stop offset="100%" stopColor="#9BC7FE" />
        </linearGradient>
      </defs>
      <path
        d="M 10 8 C 10 5.5, 12 4, 14.5 4 H 47 L 65 22 V 78 C 65 80.5, 63 82, 60.5 82 H 14.5 C 12 82, 10 80.5, 10 78 Z"
        fill={`url(#md_${uid})`}
      />
      <path d="M 47 4 L 65 22 H 51 C 48.8 22, 47 20.2, 47 18 Z" fill="#6BB1FF" />
      <rect x="20" y="33" width="33" height="4.2" rx="2.1" fill="#3B7AE4" opacity="0.72" />
      <rect x="20" y="43" width="33" height="4.2" rx="2.1" fill="#3B7AE4" opacity="0.72" />
      <rect x="20" y="53" width="22" height="4.2" rx="2.1" fill="#3B7AE4" opacity="0.72" />
      <rect
        x="41"
        y="56"
        width="42"
        height="29"
        rx="7.5"
        fill="#151920"
        stroke="#5B687C"
        strokeWidth="2.2"
      />
      <rect x="45" y="60" width="34" height="21" rx="4.5" fill="#F5F8FC" />
      <path
        d="M 50 75.5 V 65 L 54.4 70.8 L 58.8 65 V 75.5"
        stroke="#161A20"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 67.5 65 V 74.5 M 64 71.5 L 67.5 75.2 L 71 71.5"
        stroke="#161A20"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Small inline [M↓] badge for AGENTS.md card header (Scene 29) */
export const MarkdownMiniBadge: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size * 1.35}
    height={size}
    viewBox="0 0 34 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect x="1" y="2" width="32" height="20" rx="4.5" fill="#EEF3F9" />
    <path
      d="M 6 17 V 7 L 10.5 12.5 L 15 7 V 17"
      stroke="#16191F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M 24 7 V 16 M 20.5 13 L 24 16.5 L 27.5 13"
      stroke="#16191F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** 3D Blue Scroll Icon (Scene 30) */
export const ScrollIcon: React.FC<IconProps> = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 30 30"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect x="6" y="4" width="18" height="22" rx="3" fill="#6BB2FF" />
    <rect x="4" y="4" width="22" height="4.5" rx="2.2" fill="#A6D4FF" />
    <rect x="4" y="21.5" width="22" height="4.5" rx="2.2" fill="#2E70E2" />
    <rect x="10" y="11" width="10" height="2.2" rx="1" fill="#1A48A0" opacity="0.6" />
    <rect x="10" y="15.5" width="8" height="2.2" rx="1" fill="#1A48A0" opacity="0.6" />
  </svg>
);

/** 3D Blue Compass Icon (Scene 30) */
export const CompassIcon: React.FC<IconProps> = ({ size = 26, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`cmp_${uid}`} cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#94CCFF" />
          <stop offset="100%" stopColor="#2664D8" />
        </radialGradient>
      </defs>
      <circle cx="15" cy="15" r="12" fill={`url(#cmp_${uid})`} />
      <path d="M 20.2 9.8 L 16.8 16.8 L 9.8 20.2 L 13.2 13.2 Z" fill="#F0F7FF" />
      <circle cx="15" cy="15" r="1.9" fill="#2156C2" />
    </svg>
  );
};

/** 3D Glossy Blue Briefcase / Toolbox Icon (Scene 30) */
export const BriefcaseIcon: React.FC<IconProps> = ({ size = 58, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 0.88}
      viewBox="0 0 64 56"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 18px rgba(18,62,165,0.42))' }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`bf_${uid}`}
          x1="6"
          y1="12"
          x2="58"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8CC7FF" />
          <stop offset="50%" stopColor="#458EF7" />
          <stop offset="100%" stopColor="#2158C8" />
        </linearGradient>
      </defs>
      <path
        d="M 22 13 V 9.5 C 22 7.2, 23.8 5.5, 26 5.5 H 38 C 40.2 5.5, 42 7.2, 42 9.5 V 13"
        stroke="#76BAFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect
        x="6"
        y="13"
        width="52"
        height="37"
        rx="8"
        fill={`url(#bf_${uid})`}
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1"
      />
      <path d="M 6 26 H 58" stroke="#1E4EAC" strokeWidth="2.5" opacity="0.6" />
      <rect x="26.5" y="22.5" width="11" height="7.5" rx="2.4" fill="#CBE5FF" />
    </svg>
  );
};

/** Animated 4x4 dotted Claude Code matrix spinner (Scenes 10, 13) */
export const MatrixSpinner: React.FC<{ time: number; size?: number }> = ({ time, size = 28 }) => {
  const step = Math.floor(time * 9) % 12;
  const ring = [0, 1, 2, 3, 7, 11, 15, 14, 13, 12, 8, 4];
  return (
    <div
      style={{ width: size, height: size }}
      className="grid grid-cols-4 gap-[3px] shrink-0"
      aria-hidden="true"
    >
      {Array.from({ length: 16 }).map((_, i) => {
        const ringIdx = ring.indexOf(i);
        let opacity = 0.14;
        let color = '#9aa3b2';
        if (ringIdx !== -1) {
          const dist = (step - ringIdx + 12) % 12;
          if (dist === 0) {
            opacity = 1;
            color = '#ED8839';
          } else if (dist === 1) {
            opacity = 0.72;
            color = '#ED8839';
          } else if (dist === 2) {
            opacity = 0.42;
            color = '#D97757';
          } else {
            opacity = 0.16;
          }
        }
        return (
          <span
            key={i}
            style={{ backgroundColor: color, opacity }}
            className="rounded-[1.5px] block w-full h-full"
          />
        );
      })}
    </div>
  );
};
