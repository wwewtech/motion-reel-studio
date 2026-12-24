/**
 * Reads and writes the studio state that lives in the URL.
 *
 * URLs are shareable: `?reel=neon-audit&t=12.6&mode=compare&fps=120` opens the
 * player on that frame, and `?mode=library&sub=openui&ref=1641945550` opens an
 * Open UI card. The state is read once on load, then kept in sync with
 * `history.replaceState` (no history entries pile up while scrubbing).
 */
export type UrlView = 'player' | 'compare' | 'scenes' | 'library';

export interface StudioUrlState {
  reel?: string;
  time?: number;
  view: UrlView;
  sub?: string;
  fps?: 30 | 60 | 120;
  /** Open UI reference code of the open dialog. */
  ref?: string;
}

const VIEW_MODES: Record<UrlView, string> = {
  player: 'player',
  compare: 'compare',
  scenes: 'scenes',
  library: 'library',
};

/** Time is rounded to a millisecond so scrubbing does not rewrite the URL constantly. */
export function formatUrlTime(seconds: number): string {
  return String(Math.round(Math.max(0, seconds) * 1000) / 1000);
}

export function parseStudioUrl(search: string): StudioUrlState {
  const params = new URLSearchParams(search);
  const modeParam = params.get('mode');
  const view: UrlView =
    modeParam === 'compare'
      ? 'compare'
      : modeParam === 'scenes'
        ? 'scenes'
        : modeParam === 'library'
          ? 'library'
          : 'player';
  const state: StudioUrlState = { view };

  const reel = params.get('reel');
  if (reel) state.reel = reel;

  const timeRaw = params.get('t');
  if (timeRaw !== null) {
    const time = Number.parseFloat(timeRaw);
    if (Number.isFinite(time)) state.time = time;
  }

  if (view === 'library') {
    const sub = params.get('sub');
    if (sub) state.sub = sub;
  }

  const fpsRaw = Number(params.get('fps'));
  if (fpsRaw === 30 || fpsRaw === 60 || fpsRaw === 120) state.fps = fpsRaw;

  const ref = params.get('ref');
  if (ref) state.ref = ref;

  return state;
}

/**
 * Builds a query string for the state. Empty/default values are omitted so a
 * plain player URL stays short.
 */
export function serializeStudioUrl(state: StudioUrlState): string {
  const params = new URLSearchParams();
  if (state.reel) params.set('reel', state.reel);
  if (state.time !== undefined) params.set('t', formatUrlTime(state.time));
  if (state.view !== 'player') params.set('mode', VIEW_MODES[state.view]);
  if (state.view === 'library' && state.sub) params.set('sub', state.sub);
  if (state.fps) params.set('fps', String(state.fps));
  if (state.ref) params.set('ref', state.ref);
  const query = params.toString();
  return query ? `?${query}` : '';
}

/** Replaces the current URL without adding a history entry. */
export function replaceStudioUrl(state: StudioUrlState): void {
  if (typeof window === 'undefined') return;
  const next = `${window.location.pathname}${serializeStudioUrl(state)}${window.location.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next !== current) window.history.replaceState(null, '', next);
}
