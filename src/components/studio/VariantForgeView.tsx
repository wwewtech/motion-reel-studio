import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Image as ImageIcon,
  Plus,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  filterIconCatalog,
  getStaticAssetUrl,
  ICON_CATALOG,
  type CatalogIconItem,
  type CatalogOfficialVariant,
} from '../../library/iconCatalog';
import { CatalogIconRenderer } from './IconRenderer';
import { useLocale } from '../../ui/locale';
import { localize } from '../../i18n/localize';
import { buildLocalizedIconSvg, localizedIconUsage } from '../../library/iconExport';
import type { StringKey } from '../../i18n';

interface VariantForgeViewProps {
  initialItem?: CatalogIconItem | null;
  initialVariantKey?: string | null;
}

type StylePresetId =
  | 'raw'
  | 'dark-glass'
  | 'light-editorial'
  | 'app-squircle'
  | 'solid-brand'
  | 'neon-ring'
  | 'cli-pill'
  | 'soft-tint'
  | 'blueprint'
  | 'orbit-circle'
  | 'mono-white'
  | 'mono-ink';

interface StylePresetSpec {
  id: StylePresetId;
  title: string;
  subtitleKey: StringKey;
  stageBg: 'dark' | 'light';
  isWide?: boolean;
}

const STYLE_PRESETS: StylePresetSpec[] = [
  { id: 'raw', title: 'Pure SVG', subtitleKey: 'forge.pureSvgDesc', stageBg: 'dark' },
  {
    id: 'dark-glass',
    title: 'Dark Glass 3D',
    subtitleKey: 'forge.darkGlassDesc',
    stageBg: 'dark',
  },
  {
    id: 'light-editorial',
    title: 'Light Editorial',
    subtitleKey: 'forge.lightEditorialDesc',
    stageBg: 'light',
  },
  {
    id: 'app-squircle',
    title: 'macOS / iOS Squircle',
    subtitleKey: 'forge.appSquircleDesc',
    stageBg: 'dark',
  },
  {
    id: 'solid-brand',
    title: 'Solid Brand Fill',
    subtitleKey: 'forge.solidBrandDesc',
    stageBg: 'dark',
  },
  {
    id: 'neon-ring',
    title: 'Neon Plasma Ring',
    subtitleKey: 'forge.neonRingDesc',
    stageBg: 'dark',
  },
  {
    id: 'cli-pill',
    title: 'CLI / Agent Pill',
    subtitleKey: 'forge.cliPillDesc',
    stageBg: 'dark',
    isWide: true,
  },
  {
    id: 'soft-tint',
    title: 'Soft Tint Badge',
    subtitleKey: 'forge.softTintDesc',
    stageBg: 'dark',
  },
  {
    id: 'blueprint',
    title: 'Blueprint Outline',
    subtitleKey: 'forge.blueprintDesc',
    stageBg: 'dark',
  },
  {
    id: 'orbit-circle',
    title: 'Orbit Avatar Circle',
    subtitleKey: 'forge.orbitCircleDesc',
    stageBg: 'dark',
  },
  {
    id: 'mono-white',
    title: 'Mono White',
    subtitleKey: 'forge.monoWhiteDesc',
    stageBg: 'dark',
  },
  {
    id: 'mono-ink',
    title: 'Mono Ink',
    subtitleKey: 'forge.monoInkDesc',
    stageBg: 'light',
  },
];

const ACCENT_PRESETS = [
  '#ED8839',
  '#1D63ED',
  '#38BDF8',
  '#22C55E',
  '#A855F7',
  '#EF4444',
  '#F59E0B',
  '#14B8A6',
] as const;

const FEATURED_SLUGS = [
  'modern:minimax-code',
  'modern:deepseek-harness',
  'modern:orca-dev',
  'lobe:claudecode',
  'lobe:codex',
  'lobe:opencode',
  'modern:svgl-zed',
  'modern:svgl-ghostty',
  'modern:coderabbit',
  'social:telegram-color',
  'social:ru-vk',
] as const;

function sanitizeUserSvg(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed.includes('<svg') || !trimmed.includes('</svg>')) return null;
  const cleaned = trimmed
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
  if (!/viewBox=/i.test(cleaned)) {
    return cleaned.replace(/<svg\b/i, '<svg viewBox="0 0 64 64"');
  }
  return cleaned;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (full.length !== 6) return { r: 237, g: 136, b: 57 };
  return {
    r: parseInt(full.slice(0, 2), 16) || 0,
    g: parseInt(full.slice(2, 4), 16) || 0,
    b: parseInt(full.slice(4, 6), 16) || 0,
  };
}

/** Synthesizes a completely self-contained SVG file for any of the 12 studio styles */
function buildCompositeSvg(
  preset: StylePresetId,
  innerSvgRaw: string,
  accent: string,
  radiusPct: number,
  padPct: number,
  pillLabel: string,
  exportSize: number,
): string {
  const isPill = preset === 'cli-pill';
  const w = isPill ? Math.round(exportSize * 2.4) : exportSize;
  const h = isPill ? Math.round(exportSize * 0.72) : exportSize;
  const r = preset === 'orbit-circle' ? h / 2 : Math.round((Math.min(w, h) * radiusPct) / 100);
  const { r: ar, g: ag, b: ab } = hexToRgb(accent);

  const encodedInner = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(innerSvgRaw)}`;
  const padPx = Math.round((Math.min(w, h) * padPct) / 100);
  const iconBox = Math.max(16, Math.min(w, h) - padPx * 2);
  const iconX = isPill ? Math.round(h * 0.24) : Math.round((w - iconBox) / 2);
  const iconY = isPill ? Math.round((h - iconBox * 0.78) / 2) : Math.round((h - iconBox) / 2);
  const pillIconSz = Math.round(iconBox * 0.78);

  const filterDef =
    preset === 'solid-brand' || preset === 'mono-white'
      ? `<filter id="monoW"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>`
      : preset === 'mono-ink'
        ? `<filter id="monoB"><feColorMatrix type="matrix" values="0 0 0 0 0.067  0 0 0 0 0.075  0 0 0 0 0.094  0 0 0 1 0"/></filter>`
        : '';

  const imgFilterAttr =
    preset === 'solid-brand' || preset === 'mono-white'
      ? ' filter="url(#monoW)"'
      : preset === 'mono-ink'
        ? ' filter="url(#monoB)"'
        : '';

  let bgLayer = '';
  let defsExtra = '';

  if (preset === 'dark-glass') {
    defsExtra = `<linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#252B37"/><stop offset="100%" stop-color="#14171F"/></linearGradient>`;
    bgLayer = `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${r}" fill="url(#dg)" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>`;
  } else if (preset === 'light-editorial') {
    bgLayer = `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${r}" fill="#FFFFFF" stroke="rgba(17,19,24,0.12)" stroke-width="2"/>`;
  } else if (preset === 'app-squircle') {
    defsExtra = `<linearGradient id="sq" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="rgba(${ar},${ag},${ab},0.35)"/><stop offset="100%" stop-color="#111520"/></linearGradient>`;
    bgLayer = `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${r}" fill="url(#sq)" stroke="rgba(${ar},${ag},${ab},0.55)" stroke-width="2"/>`;
  } else if (preset === 'solid-brand') {
    bgLayer = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${r}" fill="${accent}"/>`;
  } else if (preset === 'neon-ring') {
    defsExtra = `<filter id="glow"><feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="${accent}" flood-opacity="0.65"/></filter>`;
    bgLayer = `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="${r}" fill="#0E1118" stroke="${accent}" stroke-width="2.5" filter="url(#glow)"/>`;
  } else if (preset === 'cli-pill') {
    bgLayer = `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${Math.round(h / 2)}" fill="#161A24" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>`;
  } else if (preset === 'soft-tint') {
    bgLayer = `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${r}" fill="rgba(${ar},${ag},${ab},0.16)" stroke="rgba(${ar},${ag},${ab},0.42)" stroke-width="2"/>`;
  } else if (preset === 'blueprint') {
    bgLayer = `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="${r}" fill="#10131A" stroke="rgba(${ar},${ag},${ab},0.75)" stroke-width="2" stroke-dasharray="6 4"/>`;
  } else if (preset === 'orbit-circle') {
    bgLayer = `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 3}" fill="#151923" stroke="${accent}" stroke-width="2.5"/>`;
  }

  const labelLayer = isPill
    ? `<text x="${iconX + pillIconSz + Math.round(h * 0.18)}" y="${Math.round(h * 0.56)}" fill="#F5F7FA" font-family="Inter, system-ui, sans-serif" font-size="${Math.round(h * 0.31)}" font-weight="700" dominant-baseline="middle">${escapeXml(pillLabel)}</text>`
    : '';

  const imgEl = isPill
    ? `<image href="${encodedInner}" x="${iconX}" y="${iconY}" width="${pillIconSz}" height="${pillIconSz}" preserveAspectRatio="xMidYMid meet"${imgFilterAttr}/>`
    : `<image href="${encodedInner}" x="${iconX}" y="${iconY}" width="${iconBox}" height="${iconBox}" preserveAspectRatio="xMidYMid meet"${imgFilterAttr}/>`;

  if (preset === 'raw') {
    return innerSvgRaw;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${filterDef}${defsExtra}</defs>${bgLayer}${imgEl}${labelLayer}</svg>`;
}

function buildVariantJsx(
  preset: StylePresetId,
  item: CatalogIconItem,
  variant: CatalogOfficialVariant | null,
  accent: string,
  pillLabel: string,
  alt: string = item.title,
  usage: string = item.jsxUsage,
): string {
  const src = getStaticAssetUrl(
    item,
    preset !== 'light-editorial' && preset !== 'mono-ink',
    variant,
  );
  const iconTag = src
    ? `<img src="${src}" alt="${alt}" className="w-8 h-8 object-contain${
        preset === 'solid-brand' || preset === 'mono-white'
          ? ' brightness-0 invert'
          : preset === 'mono-ink'
            ? ' brightness-0'
            : ''
      }" />`
    : usage;

  switch (preset) {
    case 'raw':
      return iconTag;
    case 'dark-glass':
      return `<div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-[#252B37] to-[#14171F] border border-white/15 shadow-xl flex items-center justify-center">${iconTag}</div>`;
    case 'light-editorial':
      return `<div className="w-16 h-16 rounded-2xl bg-white border border-black/10 shadow-lg flex items-center justify-center">${iconTag}</div>`;
    case 'app-squircle':
      return `<div className="w-16 h-16 rounded-[22%] border flex items-center justify-center shadow-xl" style={{ background: 'linear-gradient(135deg, ${accent}55, #111520)', borderColor: '${accent}88' }}>${iconTag}</div>`;
    case 'solid-brand':
      return `<div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '${accent}' }}>${iconTag}</div>`;
    case 'neon-ring':
      return `<div className="w-16 h-16 rounded-2xl bg-[#0E1118] border-2 flex items-center justify-center" style={{ borderColor: '${accent}', boxShadow: '0 0 24px ${accent}77' }}>${iconTag}</div>`;
    case 'cli-pill':
      return `<div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#161A24] border border-white/15 shadow-lg">${iconTag}<span className="text-sm font-bold text-white">${pillLabel}</span></div>`;
    case 'soft-tint':
      return `<div className="w-16 h-16 rounded-2xl border flex items-center justify-center" style={{ backgroundColor: '${accent}26', borderColor: '${accent}66' }}>${iconTag}</div>`;
    case 'blueprint':
      return `<div className="w-16 h-16 rounded-2xl bg-[#10131A] border border-dashed flex items-center justify-center" style={{ borderColor: '${accent}' }}>${iconTag}</div>`;
    case 'orbit-circle':
      return `<div className="w-16 h-16 rounded-full bg-[#151923] border-2 flex items-center justify-center shadow-lg" style={{ borderColor: '${accent}' }}>${iconTag}</div>`;
    case 'mono-white':
    case 'mono-ink':
      return iconTag;
  }
}

export const VariantForgeView: React.FC<VariantForgeViewProps> = ({
  initialItem = null,
  initialVariantKey = null,
}) => {
  const { locale, t } = useLocale();
  const defaultItem =
    initialItem ?? ICON_CATALOG.find((i) => i.id === 'modern:deepseek-harness') ?? ICON_CATALOG[0];

  const [selectedItem, setSelectedItem] = useState<CatalogIconItem>(defaultItem);
  const [selectedVariantKey, setSelectedVariantKey] = useState<string | null>(
    initialVariantKey ?? defaultItem.officialVariants?.[0]?.key ?? null,
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showPicker, setShowPicker] = useState<boolean>(false);

  // Custom SVG uploader state
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customName, setCustomName] = useState<string>('');
  const [customSvgInput, setCustomSvgInput] = useState<string>('');
  const [customError, setCustomError] = useState<string>('');

  // Customization controls
  const [accent, setAccent] = useState<string>(defaultItem.hex ? `#${defaultItem.hex}` : '#ED8839');
  const [radiusPct, setRadiusPct] = useState<number>(24);
  const [padPct, setPadPct] = useState<number>(22);
  const [exportSize, setExportSize] = useState<number>(256);
  const [pillLabel, setPillLabel] = useState<string>('');
  const [rawSvgCache, setRawSvgCache] = useState<string>('');
  const [feedbackId, setFeedbackId] = useState<string | null>(null);

  const activeVariant = useMemo<CatalogOfficialVariant | null>(() => {
    if (!selectedItem.officialVariants || selectedItem.officialVariants.length === 0) {
      return null;
    }
    return (
      selectedItem.officialVariants.find((v) => v.key === selectedVariantKey) ??
      selectedItem.officialVariants[0]
    );
  }, [selectedItem, selectedVariantKey]);

  const monoPreferredVariant = useMemo<CatalogOfficialVariant | null>(() => {
    if (!selectedItem.officialVariants || selectedItem.officialVariants.length === 0) {
      return activeVariant;
    }
    if (activeVariant?.isMono) return activeVariant;
    const monoIcon = selectedItem.officialVariants.find((v) => v.isMono && !v.isWordmark);
    return monoIcon ?? activeVariant;
  }, [selectedItem, activeVariant]);

  // Load raw SVG text for standalone SVG & PNG export
  useEffect(() => {
    let cancelled = false;
    const loadSvg = async () => {
      if (selectedItem.source === 'custom' && selectedItem.customSvgText) {
        setRawSvgCache(selectedItem.customSvgText);
        return;
      }
      const staticUrl = getStaticAssetUrl(selectedItem, false, activeVariant);
      if (staticUrl) {
        try {
          const res = await fetch(staticUrl);
          if (res.ok) {
            const text = await res.text();
            if (!cancelled) setRawSvgCache(text);
            return;
          }
        } catch {
          // fallback below
        }
      }
      if (!cancelled) {
        setRawSvgCache(buildLocalizedIconSvg(selectedItem, locale, 64, true, activeVariant));
      }
    };
    void loadSvg();
    return () => {
      cancelled = true;
    };
  }, [selectedItem, activeVariant, locale]);

  const searchHits = useMemo(() => {
    if (!searchQuery.trim()) {
      return FEATURED_SLUGS.map((id) => ICON_CATALOG.find((i) => i.id === id)).filter(
        Boolean,
      ) as CatalogIconItem[];
    }
    return filterIconCatalog(ICON_CATALOG, searchQuery, 'all', false, locale).slice(0, 18);
  }, [searchQuery, locale]);

  const handleSelectItem = (item: CatalogIconItem) => {
    setSelectedItem(item);
    setSelectedVariantKey(item.officialVariants?.[0]?.key ?? null);
    setPillLabel('');
    if (item.hex) setAccent(`#${item.hex}`);
    setShowPicker(false);
  };

  const handleCreateCustomSvg = () => {
    const clean = sanitizeUserSvg(customSvgInput);
    if (!clean) {
      setCustomError(t('forge.invalidSvg'));
      return;
    }
    const title = customName.trim() || t('forge.defaultCustomName');
    const customItem: CatalogIconItem = {
      id: `custom:${Date.now()}`,
      slug: title.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-'),
      title,
      category: 'agents',
      source: 'custom',
      sourceLabel: t('forge.customSource'),
      tags: title.toLowerCase(),
      customSvgText: clean,
      jsxImport: `// ${t('forge.customComment')}`,
      jsxUsage: clean,
    };
    setSelectedItem(customItem);
    setSelectedVariantKey(null);
    setPillLabel(title);
    setCustomError('');
    setShowCustomModal(false);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const txt = typeof reader.result === 'string' ? reader.result : '';
      setCustomSvgInput(txt);
      if (!customName.trim()) {
        setCustomName(file.name.replace(/\.svg$/i, ''));
      }
    };
    reader.readAsText(file);
  };

  const flashFeedback = (key: string) => {
    setFeedbackId(key);
    window.setTimeout(() => {
      setFeedbackId((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const getPresetSvg = (presetId: StylePresetId) => {
    const base =
      rawSvgCache || buildLocalizedIconSvg(selectedItem, locale, 64, true, activeVariant);
    return buildCompositeSvg(
      presetId,
      base,
      accent,
      radiusPct,
      padPct,
      pillLabel || localize(locale, selectedItem.title),
      exportSize,
    );
  };

  const handleCopySvg = (presetId: StylePresetId) => {
    const svg = getPresetSvg(presetId);
    void navigator.clipboard?.writeText(svg).catch(() => {});
    flashFeedback(`${presetId}:svg`);
  };

  const handleCopyJsx = (presetId: StylePresetId) => {
    const jsx = buildVariantJsx(
      presetId,
      selectedItem,
      activeVariant,
      accent,
      pillLabel || localize(locale, selectedItem.title),
      localize(locale, selectedItem.title),
      localizedIconUsage(selectedItem, locale),
    );
    void navigator.clipboard?.writeText(jsx).catch(() => {});
    flashFeedback(`${presetId}:jsx`);
  };

  const handleDownloadSvg = (presetId: StylePresetId) => {
    const svg = getPresetSvg(presetId);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedItem.slug}-${presetId}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    flashFeedback(`${presetId}:dl-svg`);
  };

  const handleDownloadPng = (presetId: StylePresetId) => {
    const svg = getPresetSvg(presetId);
    const isPill = presetId === 'cli-pill';
    const w = isPill ? exportSize * 2.4 : exportSize;
    const h = isPill ? exportSize * 0.72 : exportSize;
    const img = new window.Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w * 2);
      canvas.height = Math.round(h * 2);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(2, 2);
        ctx.drawImage(img, 0, 0, w, h);
        const pngUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = `${selectedItem.slug}-${presetId}@2x.png`;
        a.click();
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
    flashFeedback(`${presetId}:dl-png`);
  };

  const renderLiveVariant = (preset: StylePresetSpec) => {
    const innerPad = `${Math.max(8, Math.round(padPct * 0.45))}px`;
    const rStyle = preset.id === 'orbit-circle' ? '9999px' : `${radiusPct}%`;
    const iconSz = preset.id === 'cli-pill' ? 24 : 38;

    switch (preset.id) {
      case 'raw':
        return (
          <CatalogIconRenderer
            item={selectedItem}
            size={48}
            darkSurface={true}
            variant={activeVariant}
            allowWideWordmark={true}
          />
        );
      case 'dark-glass':
        return (
          <div
            style={{ borderRadius: rStyle, padding: innerPad }}
            className="w-[84px] h-[84px] bg-gradient-to-b from-[#252B37] to-[#14171F] border border-white/[0.16] shadow-[0_14px_30px_rgba(0,0,0,0.55)] flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={activeVariant}
            />
          </div>
        );
      case 'light-editorial':
        return (
          <div
            style={{ borderRadius: rStyle, padding: innerPad }}
            className="w-[84px] h-[84px] bg-white border border-black/[0.1] shadow-[0_12px_28px_rgba(15,23,42,0.16)] flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={false}
              variant={activeVariant}
            />
          </div>
        );
      case 'app-squircle':
        return (
          <div
            style={{
              borderRadius: rStyle,
              padding: innerPad,
              background: `linear-gradient(135deg, ${accent}55 0%, #111520 100%)`,
              borderColor: `${accent}88`,
            }}
            className="w-[84px] h-[84px] border shadow-[0_16px_32px_rgba(0,0,0,0.5)] flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={activeVariant}
            />
          </div>
        );
      case 'solid-brand':
        return (
          <div
            style={{ borderRadius: rStyle, padding: innerPad, backgroundColor: accent }}
            className="w-[84px] h-[84px] shadow-[0_14px_30px_rgba(0,0,0,0.45)] flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={monoPreferredVariant}
              forceMono="white"
            />
          </div>
        );
      case 'neon-ring':
        return (
          <div
            style={{
              borderRadius: rStyle,
              padding: innerPad,
              borderColor: accent,
              boxShadow: `0 0 28px ${accent}66, inset 0 0 14px ${accent}22`,
            }}
            className="w-[84px] h-[84px] bg-[#0D1017] border-2 flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={activeVariant}
            />
          </div>
        );
      case 'cli-pill':
        return (
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#161A24] border border-white/[0.16] shadow-xl max-w-[240px]">
            <CatalogIconRenderer
              item={selectedItem}
              size={22}
              darkSurface={true}
              variant={activeVariant}
            />
            <span className="text-[13px] font-bold text-[#F5F7FA] truncate">
              {pillLabel || localize(locale, selectedItem.title)}
            </span>
          </div>
        );
      case 'soft-tint':
        return (
          <div
            style={{
              borderRadius: rStyle,
              padding: innerPad,
              backgroundColor: `${accent}24`,
              borderColor: `${accent}66`,
            }}
            className="w-[84px] h-[84px] border flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={activeVariant}
            />
          </div>
        );
      case 'blueprint':
        return (
          <div
            style={{ borderRadius: rStyle, padding: innerPad, borderColor: `${accent}BB` }}
            className="w-[84px] h-[84px] bg-[#10131A] border-[1.5px] border-dashed flex items-center justify-center"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={activeVariant}
            />
          </div>
        );
      case 'orbit-circle':
        return (
          <div
            style={{ borderColor: accent }}
            className="w-[84px] h-[84px] rounded-full bg-[#151923] border-2 shadow-xl flex items-center justify-center p-3"
          >
            <CatalogIconRenderer
              item={selectedItem}
              size={iconSz}
              darkSurface={true}
              variant={activeVariant}
            />
          </div>
        );
      case 'mono-white':
        return (
          <CatalogIconRenderer
            item={selectedItem}
            size={48}
            darkSurface={true}
            variant={monoPreferredVariant}
            forceMono="white"
            allowWideWordmark={true}
          />
        );
      case 'mono-ink':
        return (
          <CatalogIconRenderer
            item={selectedItem}
            size={48}
            darkSurface={false}
            variant={monoPreferredVariant}
            forceMono="black"
            allowWideWordmark={true}
          />
        );
    }
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Top Control Studio Panel */}
      <div className="rounded-lg bg-surface border border-line p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Active Base Icon Summary + Switcher */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 rounded-md bg-raised border border-line flex items-center justify-center shrink-0">
              <CatalogIconRenderer
                item={selectedItem}
                size={34}
                darkSurface={true}
                variant={activeVariant}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-title font-semibold text-ink truncate">
                  {localize(locale, selectedItem.title)}
                </h2>
                <span className="font-mono tnum text-micro text-ink-faint">
                  {t('forge.variantsCount')}
                </span>
              </div>
              <p className="text-ui text-ink-muted truncate mt-0.5">
                {selectedItem.sourceLabel ?? selectedItem.source} · {t('forge.exportNote')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => setShowPicker((p) => !p)}
              aria-expanded={showPicker}
              className="btn btn--ghost"
            >
              <Search size={14} />
              <span>{t('forge.changeIcon')}</span>
              <span className="font-mono tnum text-micro text-ink-faint">
                ({ICON_CATALOG.length.toLocaleString('ru-RU')})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowCustomModal((p) => !p)}
              aria-expanded={showCustomModal}
              className="btn btn--primary"
            >
              <Plus size={14} />
              <span>{t('forge.addCustom')}</span>
            </button>
          </div>
        </div>

        {/* Inline Icon Picker */}
        {showPicker && (
          <div className="rounded-md bg-ground border border-line p-3.5 space-y-3">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('forge.searchPlaceholder')}
                aria-label={t('forge.searchIcons')}
                className="w-full h-10 pl-9 pr-10 rounded-sm bg-surface border border-line hover:border-line-strong text-ui text-ink placeholder:text-ink-faint"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('forge.clearSearch')}
                  className="btn btn--icon absolute right-1 top-1/2 -translate-y-1/2"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {searchHits.map((hit) => {
                const active = hit.id === selectedItem.id;
                return (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => handleSelectItem(hit)}
                    aria-pressed={active}
                    className={`p-2 rounded-sm border text-left flex items-center gap-2 transition-colors ${
                      active
                        ? 'bg-raised border-line-strong text-ink'
                        : 'bg-surface border-line text-ink-muted hover:bg-raised hover:text-ink'
                    }`}
                  >
                    <CatalogIconRenderer item={hit} size={20} darkSurface={true} />
                    <span className="text-micro font-medium truncate">
                      {localize(locale, hit.title)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Custom SVG Upload / Paste Drawer */}
        {showCustomModal && (
          <div className="rounded-md bg-ground border border-line p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <span className="text-ui font-medium text-ink inline-flex items-center gap-1.5 min-w-0">
                <Upload size={14} className="text-ink-faint shrink-0" />
                <span>{t('forge.pasteHint')}</span>
              </span>
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                aria-label={t('forge.closeSvgDrawer')}
                className="btn btn--icon shrink-0"
              >
                <X size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5">
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder={t('forge.namePlaceholder')}
                aria-label={t('forge.nameAria')}
                className="h-9 px-3 rounded-sm bg-surface border border-line focus-visible:border-line-strong text-ui text-ink placeholder:text-ink-faint"
              />
              <label className="btn btn--ghost cursor-pointer">
                <Upload size={13} />
                <span>{t('forge.fileLabel')}</span>
                <input
                  type="file"
                  accept=".svg,image/svg+xml"
                  onChange={handleUploadFile}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              value={customSvgInput}
              onChange={(e) => setCustomSvgInput(e.target.value)}
              rows={3}
              placeholder='<svg viewBox="0 0 24 24" ...>...</svg>'
              aria-label={t('forge.svgAria')}
              className="w-full p-2.5 rounded-sm bg-surface border border-line focus-visible:border-line-strong font-mono text-micro text-ink-muted"
            />
            {customError && <div className="text-ui text-ink">{customError}</div>}
            <div className="flex justify-end">
              <button type="button" onClick={handleCreateCustomSvg} className="btn btn--ghost">
                {t('forge.create')}
              </button>
            </div>
          </div>
        )}

        {/* Official SVG Source Variants Switcher (if item has multiple official SVGs) */}
        {selectedItem.officialVariants && selectedItem.officialVariants.length > 1 && (
          <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-line">
            <span className="text-ui text-ink-muted inline-flex items-center gap-1.5 mr-1">
              <Sparkles size={12} className="text-ink-faint" />
              <span>
                {t('forge.officialSources')}{' '}
                <span className="font-mono tnum text-ink-faint">
                  ({selectedItem.officialVariants.length})
                </span>
              </span>
            </span>
            <div
              className="segment flex-wrap max-w-full"
              role="group"
              aria-label={t('forge.sources')}
            >
              {selectedItem.officialVariants.map((v) => {
                const active = activeVariant?.key === v.key;
                return (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => setSelectedVariantKey(v.key)}
                    aria-pressed={active}
                    className={`segment__item font-sans text-ui px-3 py-2 transition-colors ${
                      active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {localize(locale, v.label)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Customization Controls: Accent, Radius, Padding, Size, Pill Label */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 pt-4 border-t border-line">
          <div className="space-y-2">
            <label className="text-micro font-medium text-ink-faint block">
              {t('forge.accentColor')}{' '}
              <span className="font-mono tnum text-ink-muted">{accent.toLowerCase()}</span>
            </label>
            <div className="flex items-center gap-1.5 flex-wrap">
              {ACCENT_PRESETS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setAccent(c)}
                  aria-label={t('forge.colorAria', { color: c })}
                  aria-pressed={accent.toLowerCase() === c.toLowerCase()}
                  className={`w-5 h-5 rounded-xs cursor-pointer border transition-colors ${
                    accent.toLowerCase() === c.toLowerCase()
                      ? 'border-ink'
                      : 'border-line-strong hover:border-ink-muted'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                type="color"
                value={accent}
                onChange={(e) => setAccent(e.target.value)}
                aria-label={t('forge.customColor')}
                className="w-6 h-6 rounded-sm bg-transparent border border-line-strong cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-micro font-medium text-ink-faint flex justify-between">
              <span>{t('forge.radius')}</span>
              <span className="font-mono tnum text-ink-muted">{radiusPct}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={50}
              value={radiusPct}
              onChange={(e) => setRadiusPct(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <div className="space-y-2">
            <label className="text-micro font-medium text-ink-faint flex justify-between">
              <span>{t('forge.padding')}</span>
              <span className="font-mono tnum text-ink-muted">{padPct}%</span>
            </label>
            <input
              type="range"
              min={10}
              max={34}
              value={padPct}
              onChange={(e) => setPadPct(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <div className="space-y-2">
            <label className="text-micro font-medium text-ink-faint block">
              {t('forge.cliLabel')}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={pillLabel || localize(locale, selectedItem.title)}
                onChange={(e) => setPillLabel(e.target.value)}
                aria-label={t('forge.cliLabel')}
                className="flex-1 min-w-0 h-9 px-2.5 rounded-sm bg-ground border border-line focus-visible:border-line-strong text-ui text-ink"
              />
              <select
                value={exportSize}
                onChange={(e) => setExportSize(Number(e.target.value))}
                aria-label={t('forge.exportSize')}
                className="h-9 px-2 rounded-sm bg-ground border border-line focus-visible:border-line-strong text-ui font-mono tnum text-ink"
              >
                <option value={64}>64px</option>
                <option value={128}>128px</option>
                <option value={256}>256px</option>
                <option value={512}>512px</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 12 Live Generated Variants Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {STYLE_PRESETS.map((preset) => (
          <article
            key={preset.id}
            className="rounded-lg bg-surface border border-line overflow-hidden flex flex-col"
          >
            <div
              className={`h-[144px] flex items-center justify-center p-4 border-b border-line ${
                preset.stageBg === 'light' ? 'bg-[#F3F5F8]' : 'bg-[#0c0e13] mg-stage-grid'
              }`}
            >
              {renderLiveVariant(preset)}
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-ui font-semibold text-ink">{preset.title}</h3>
                <p className="text-micro text-ink-muted mt-0.5">{t(preset.subtitleKey)}</p>
              </div>
              <div className="grid grid-cols-4 gap-1.5 pt-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => handleCopySvg(preset.id)}
                  aria-label={t('forge.copySvgAria', { title: preset.title })}
                  title={t('forge.copySvg')}
                  className="btn btn--ghost h-8 px-1 gap-1 text-micro min-w-0"
                >
                  {feedbackId === `${preset.id}:svg` ? (
                    <Check size={12} className="text-accent shrink-0" />
                  ) : (
                    <Copy size={12} className="shrink-0" />
                  )}
                  <span>SVG</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSvg(preset.id)}
                  aria-label={t('forge.downloadSvgAria', { title: preset.title })}
                  title={t('forge.downloadSvg')}
                  className="btn btn--ghost h-8 px-1 gap-1 text-micro min-w-0"
                >
                  <Download size={12} className="shrink-0" />
                  <span>.svg</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPng(preset.id)}
                  aria-label={t('forge.downloadPngAria', { title: preset.title })}
                  title={t('forge.downloadPng')}
                  className="btn btn--ghost h-8 px-1 gap-1 text-micro min-w-0"
                >
                  <ImageIcon size={12} className="shrink-0" />
                  <span>PNG</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyJsx(preset.id)}
                  aria-label={t('forge.copyJsxAria', { title: preset.title })}
                  title={t('forge.copyJsx')}
                  className="btn btn--ghost h-8 px-1 gap-1 text-micro min-w-0"
                >
                  {feedbackId === `${preset.id}:jsx` ? (
                    <Check size={12} className="text-accent shrink-0" />
                  ) : (
                    <Code2 size={12} className="shrink-0" />
                  )}
                  <span>JSX</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
