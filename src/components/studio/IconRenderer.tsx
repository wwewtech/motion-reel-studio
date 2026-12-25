import React from 'react';
import {
  BalanceScalesIcon,
  BlueBrainIcon,
  BlueClipboardIcon,
  BlueFolderIcon,
  BlueHourglassIcon,
  BlueKeycapBadge,
  BlueLaptopIcon,
  BluePencilIcon,
  BraidedKnotIcon,
  BriefcaseIcon,
  CaterpillarBugIcon,
  ClaudeStarburstGlyph,
  ClaudeStarburstIcon,
  CodexKnotIcon,
  DocPencilIcon,
  GearIcon,
  GreenCheckIcon,
  MarkdownDocIcon,
  PuzzleIcon,
  ReceiptIcon,
  RefreshSquareIcon,
  SetSquareIcon,
  SpeechBubbleIcon,
  SpiralNotepadIcon,
  TargetIcon,
  TelegramPlaneIcon,
  TokenCoinIcon,
  WingedWalletIcon,
} from '../motion/Icons';
import { ClawdFlatIcon, NeonSparkleIcon } from '../motion/LightPrimitives';
import { PixelMascot } from '../motion/PixelMascot';
import {
  getStaticAssetUrl,
  resolveBrandColor,
  type CatalogIconItem,
  type CatalogOfficialVariant,
  type StudioIconKey,
} from '../../library/iconCatalog';
import { useLocale } from '../../ui/locale';
import { localize } from '../../i18n/localize';

function renderStudioIcon(key: StudioIconKey, size: number, time: number): React.ReactNode {
  switch (key) {
    case 'claude-code':
      return <ClaudeStarburstIcon size={size} />;
    case 'claude-glyph':
      return <ClaudeStarburstGlyph size={size} />;
    case 'codex-app':
      return <CodexKnotIcon size={size} />;
    case 'gemini-neon':
      return <NeonSparkleIcon size={size} />;
    case 'clawd-flat':
      return <ClawdFlatIcon size={size} />;
    case 'clawd-laptop':
      return <PixelMascot variant="laptop" time={time} size={size * 1.15} />;
    case 'clawd-thinking':
      return <PixelMascot variant="thinking" time={time} size={size * 1.05} />;
    case 'clawd-magnifier':
      return <PixelMascot variant="magnifier" time={time} size={size * 1.15} />;
    case 'clawd-checker':
      return <PixelMascot variant="checker" time={time} size={size * 1.15} />;
    case 'clawd-visor':
      return <PixelMascot variant="visor" time={time} size={size * 1.15} />;
    case 'clawd-question':
      return <PixelMascot variant="question" time={time} size={size * 1.1} />;
    case 'clawd-wrench':
      return <PixelMascot variant="wrench" time={time} size={size * 1.15} />;
    case 'keycap-1':
      return <BlueKeycapBadge num={1} size={size} />;
    case 'keycap-2':
      return <BlueKeycapBadge num={2} size={size} />;
    case 'keycap-3':
      return <BlueKeycapBadge num={3} size={size} />;
    case 'keycap-4':
      return <BlueKeycapBadge num={4} size={size} />;
    case 'keycap-5':
      return <BlueKeycapBadge num={5} size={size} />;
    case 'brain-3d':
      return <BlueBrainIcon size={size * 1.05} />;
    case 'hourglass-3d':
      return <BlueHourglassIcon size={size * 0.85} progress={0.45} />;
    case 'wallet-3d':
      return <WingedWalletIcon size={size * 1.1} time={time} />;
    case 'folder-3d':
      return <BlueFolderIcon size={size * 1.05} />;
    case 'clipboard-3d':
      return <BlueClipboardIcon size={size * 0.88} />;
    case 'speech-3d':
      return <SpeechBubbleIcon size={size} />;
    case 'caterpillar-3d':
      return <CaterpillarBugIcon size={size} />;
    case 'refresh-3d':
      return <RefreshSquareIcon size={size} />;
    case 'scales-3d':
      return <BalanceScalesIcon size={size} tilt={Math.sin(time * 2) * 8} />;
    case 'receipt-3d':
      return <ReceiptIcon size={size} />;
    case 'doc-pencil-3d':
      return <DocPencilIcon size={size} />;
    case 'notepad-3d':
      return <SpiralNotepadIcon size={size} />;
    case 'laptop-3d':
      return <BlueLaptopIcon size={size} />;
    case 'pencil-3d':
      return <BluePencilIcon size={size} />;
    case 'puzzle-3d':
      return <PuzzleIcon size={size} />;
    case 'setsquare-3d':
      return <SetSquareIcon size={size} />;
    case 'knot-3d':
      return <BraidedKnotIcon size={size} />;
    case 'markdown-3d':
      return <MarkdownDocIcon size={size * 0.92} />;
    case 'briefcase-3d':
      return <BriefcaseIcon size={size} />;
    case 'telegram-official':
      return <TelegramPlaneIcon size={size} />;
    case 'target-3d':
      return <TargetIcon size={size} />;
    case 'gear-3d':
      return <GearIcon size={size} />;
    case 'check-green':
      return <GreenCheckIcon size={size} />;
    case 'coin-token':
      return <TokenCoinIcon size={size} />;
  }
}

interface CatalogIconRendererProps {
  item: CatalogIconItem;
  size?: number;
  darkSurface?: boolean;
  time?: number;
  variant?: CatalogOfficialVariant | null;
  forceMono?: 'white' | 'black' | null;
  allowWideWordmark?: boolean;
}

export const CatalogIconRenderer: React.FC<CatalogIconRendererProps> = React.memo(
  ({
    item,
    size = 32,
    darkSurface = true,
    time = 0,
    variant = null,
    forceMono = null,
    allowWideWordmark = false,
  }) => {
    const { locale } = useLocale();
    const title = localize(locale, item.title);
    const monoFilterClass =
      forceMono === 'white' ? 'brightness-0 invert' : forceMono === 'black' ? 'brightness-0' : '';

    if (item.source === 'custom' && item.customSvgText) {
      const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(item.customSvgText)}`;
      return (
        <img
          src={dataUrl}
          width={size}
          height={size}
          alt={title}
          className={`shrink-0 object-contain select-none ${monoFilterClass}`}
          style={{
            maxWidth: allowWideWordmark ? size * 2.6 : size,
            maxHeight: size,
            width: allowWideWordmark ? 'auto' : size,
            height: allowWideWordmark ? 'auto' : size,
          }}
        />
      );
    }

    if (variant) {
      const src = getStaticAssetUrl(item, darkSurface, variant);
      if (src) {
        const effectiveFilter =
          forceMono !== null
            ? monoFilterClass
            : variant.isMono && !variant.darkUrl
              ? darkSurface
                ? 'brightness-0 invert'
                : 'brightness-0'
              : '';
        const wide =
          allowWideWordmark || Boolean(variant.isWordmark) || variant.key.startsWith('history:');
        return (
          <img
            src={src}
            alt={`${title} (${localize(locale, variant.label)})`}
            loading="lazy"
            decoding="async"
            className={`shrink-0 object-contain select-none ${effectiveFilter}`}
            style={
              wide
                ? {
                    maxWidth: Math.min(size * 2.6, 108),
                    maxHeight: size,
                    width: 'auto',
                    height: 'auto',
                  }
                : { width: size, height: size }
            }
          />
        );
      }
    }

    if (item.source === 'studio' && item.studioKey) {
      // Studio marks sit on a quiet, square ground of their own size — no ring, no glow.
      return (
        <span
          className={`inline-flex items-center justify-center shrink-0 ${monoFilterClass}`}
          style={{ width: size, height: size }}
        >
          {renderStudioIcon(item.studioKey, size, time)}
        </span>
      );
    }

    if (item.source === 'lobehub' || item.source === 'official-svg') {
      const src = getStaticAssetUrl(item, darkSurface, variant);
      if (!src) return null;
      const isMono = variant ? variant.isMono : Boolean(item.assetIsMono);
      const hasDark = variant ? Boolean(variant.darkUrl) : Boolean(item.assetHasDarkVariant);
      const isWordmark = variant
        ? Boolean(variant.isWordmark)
        : Boolean(
            item.officialVariants?.[0]?.isWordmark ||
            (item.assetFile && item.assetFile.includes('wordmark')),
          );

      const effectiveFilter =
        forceMono !== null
          ? monoFilterClass
          : isMono && !hasDark
            ? darkSurface
              ? 'brightness-0 invert'
              : 'brightness-0'
            : '';

      const wide = allowWideWordmark || isWordmark;
      return (
        <img
          src={src}
          alt={title}
          loading="lazy"
          decoding="async"
          className={`shrink-0 object-contain select-none ${effectiveFilter}`}
          style={
            wide
              ? {
                  maxWidth: Math.min(size * 2.5, 92),
                  maxHeight: size,
                  width: 'auto',
                  height: 'auto',
                }
              : { width: size, height: size }
          }
        />
      );
    }

    if (item.source === 'simple-icons' && item.brandPath) {
      const fill =
        forceMono === 'white'
          ? 'var(--color-ink)'
          : forceMono === 'black'
            ? 'var(--color-ground)'
            : resolveBrandColor(item.hex ?? 'FFFFFF', darkSurface);
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          style={{ fill }}
          className="shrink-0"
          aria-hidden="true"
        >
          <path d={item.brandPath} />
        </svg>
      );
    }

    if (item.source === 'lucide' && item.lucideNodes) {
      const stroke =
        forceMono === 'white'
          ? 'var(--color-ink)'
          : forceMono === 'black'
            ? 'var(--color-ground)'
            : darkSurface
              ? 'var(--color-ink)'
              : 'var(--color-ground)';
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          style={{ stroke }}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          {item.lucideNodes.map(([tag, attrs], idx) =>
            React.createElement(tag, { key: idx, ...attrs }),
          )}
        </svg>
      );
    }

    return null;
  },
);
