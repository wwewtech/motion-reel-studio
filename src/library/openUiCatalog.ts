import { assetUrl } from './assetUrl';

export type OpenUiSection = 'shots' | 'appsites' | 'motion';

export interface OpenUiEntry {
  ref: string;
  section: OpenUiSection;
  title: string;
  app: string;
  category: string | null;
  tags: string[];
  poster: string;
  video: string;
  duration: number | null;
  size: string | null;
}

/** Text fields that are only fetched when a card is opened. */
export interface OpenUiDetails {
  slug: string;
  short: string;
  long: string;
  prompt: string;
}

export interface OpenUiDetailsIndex {
  schema: string;
  commit: string;
  details: Record<string, OpenUiDetails>;
}

export interface OpenUiCatalog {
  schema: string;
  source: string;
  commit: string;
  counts: Record<OpenUiSection, number>;
  entries: OpenUiEntry[];
}

export const OPEN_UI_SOURCE = 'https://github.com/21ar/open-ui';
export const OPEN_UI_COMMIT = 'e12565d59c7d980fa5bb6c4682a8d550dbc22db5';
export const OPEN_UI_GUIDES_BASE = `https://raw.githubusercontent.com/21ar/open-ui/${OPEN_UI_COMMIT}/guides/references`;

/** Raw index shipped as a static asset (not part of the JS bundle). */
export const OPEN_UI_CATALOG_URL = assetUrl('/assets/open-ui/catalog.json');
export const OPEN_UI_DETAILS_URL = assetUrl('/assets/open-ui/details.json');

export type OpenUiErrorCode =
  | 'empty-index'
  | 'index-schema'
  | 'no-entries'
  | 'index-revision'
  | 'index-load'
  | 'details-load'
  | 'details-schema'
  | 'details-revision'
  | 'no-details'
  | 'guide-load'
  | 'guide-empty';

/** Loader failure with a stable code, so the UI can localize it. */
export class OpenUiError extends Error {
  readonly code: OpenUiErrorCode;
  readonly detail?: string | number;

  constructor(code: OpenUiErrorCode, detail?: string | number) {
    super(`Open UI: ${code}${detail === undefined ? '' : ` (${detail})`}`);
    this.name = 'OpenUiError';
    this.code = code;
    this.detail = detail;
  }
}

export function parseOpenUiCatalog(raw: unknown): OpenUiCatalog {
  if (!raw || typeof raw !== 'object') throw new OpenUiError('empty-index');
  const source = raw as Partial<OpenUiCatalog>;
  if (source.schema !== 'open-ui-index/1') throw new OpenUiError('index-schema', source.schema);
  if (!Array.isArray(source.entries)) throw new OpenUiError('no-entries');
  if (source.commit !== OPEN_UI_COMMIT) {
    throw new OpenUiError('index-revision', source.commit);
  }
  return source as OpenUiCatalog;
}

/** Fetches the index. Callers memoise the promise (see OpenUiView). */
export async function loadOpenUiCatalog(signal?: AbortSignal): Promise<OpenUiCatalog> {
  const response = await fetch(OPEN_UI_CATALOG_URL, { signal });
  if (!response.ok) throw new OpenUiError('index-load', response.status);
  return parseOpenUiCatalog(await response.json());
}

/**
 * Descriptions and prompts are a separate file: the gallery needs none of them
 * until a card is opened (maintenance: 2.7 MB for 2475 entries).
 */
export async function loadOpenUiDetails(signal?: AbortSignal): Promise<OpenUiDetailsIndex> {
  const response = await fetch(OPEN_UI_DETAILS_URL, { signal });
  if (!response.ok) throw new OpenUiError('details-load', response.status);
  const raw = (await response.json()) as Partial<OpenUiDetailsIndex>;
  if (raw.schema !== 'open-ui-details/1') throw new OpenUiError('details-schema', raw.schema);
  if (raw.commit !== OPEN_UI_COMMIT) {
    throw new OpenUiError('details-revision', raw.commit);
  }
  if (!raw.details || typeof raw.details !== 'object') {
    throw new OpenUiError('no-details');
  }
  return raw as OpenUiDetailsIndex;
}

export interface OpenUiFilter {
  query?: string;
  section?: OpenUiSection | 'all';
  category?: string;
  tag?: string;
}

/**
 * Filters by title/app/category/tags and by section, category and tag.
 * A query matches every whitespace-separated token (AND) across those fields.
 */
export function filterOpenUi(entries: OpenUiEntry[], filter: OpenUiFilter): OpenUiEntry[] {
  const tokens = (filter.query ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    if (filter.section && filter.section !== 'all' && entry.section !== filter.section) {
      return false;
    }
    if (filter.category && entry.category !== filter.category) return false;
    if (filter.tag && !entry.tags.includes(filter.tag)) return false;
    if (tokens.length === 0) return true;
    const haystack = [entry.title, entry.app, entry.category ?? '', ...entry.tags]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

/** Counts a facet over the given entries, ordered by frequency then name. */
export function countOpenUiFacet(
  entries: OpenUiEntry[],
  key: 'category' | 'tag' | 'app',
): { value: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const entry of entries) {
    const values = key === 'tag' ? entry.tags : key === 'category' ? [entry.category] : [entry.app];
    for (const value of values) {
      if (!value) continue;
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

/** Fetches the upstream DESIGN.md guide text for one reference. */
export async function loadOpenUiGuide(ref: string, signal?: AbortSignal): Promise<string> {
  const response = await fetch(openUiGuideUrl(ref), { signal });
  if (!response.ok) throw new OpenUiError('guide-load', response.status);
  const text = await response.text();
  if (!text.trim()) throw new OpenUiError('guide-empty');
  return text;
}

/** Stable, readable id the upstream guide uses for this reference. */
export function openUiGuideUrl(ref: string): string {
  return `${OPEN_UI_GUIDES_BASE}/${encodeURIComponent(ref)}/DESIGN.md`;
}

export function formatOpenUiDuration(seconds: number | null, locale: 'ru' | 'en' = 'ru'): string {
  if (seconds === null || !Number.isFinite(seconds)) return '';
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  if (minutes > 0) return `${minutes}:${String(rest).padStart(2, '0')}`;
  return `${seconds.toFixed(1)} ${locale === 'en' ? 's' : 'с'}`;
}

/**
 * The catalogue's posters are 800–1200 px PNGs (≈90 KB each). The grid only
 * needs a thumbnail, so request a smaller webp; fall back to the original URL
 * for hosts that do not speak Gumlet's query parameters.
 */
export function openUiPosterUrl(poster: string, width = 480): string {
  if (!poster) return poster;
  try {
    const url = new URL(poster);
    // Only rewrite query-parameter CDNs; private/data URLs stay untouched.
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return poster;
    url.searchParams.set('width', String(width));
    url.searchParams.set('format', 'webp');
    return url.toString();
  } catch {
    return poster;
  }
}
