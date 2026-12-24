/**
 * Decides whether a key press should be treated as a studio shortcut.
 *
 * The studio binds Space, arrows, `, . [ ]`, `m` and `c`. Those bindings must
 * never steal keys from a focused control, from text entry, or from the
 * library views where no player is on screen.
 */
export type ShortcutView = 'player' | 'compare' | 'scenes' | 'library';

export interface ShortcutContext {
  view: ShortcutView;
  /** `event.target.tagName`, upper-case or lower-case — the check is case-insensitive. */
  tagName?: string;
  /** `event.target.isContentEditable`. */
  contentEditable?: boolean;
  /** True while a modal dialog owns the keyboard (the Open UI card dialog). */
  dialogOpen?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  /** `event.code`, e.g. `Space` or `KeyC`. */
  code?: string;
}

/** Elements that use Space/Enter themselves. */
const INTERACTIVE_TAGS = new Set(['BUTTON', 'A', 'OPTION', 'SUMMARY']);
/** Elements that consume every printable key. */
const TEXT_ENTRY_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export function shouldHandleShortcut(context: ShortcutContext): boolean {
  if (context.view === 'library') return false;
  if (context.dialogOpen) return false;
  if (context.ctrlKey || context.metaKey || context.altKey) return false;
  if (context.contentEditable) return false;

  const tag = (context.tagName ?? '').toUpperCase();
  if (TEXT_ENTRY_TAGS.has(tag)) return false;

  // A focused button already does something on Space; the global handler would
  // toggle playback *and* the button would activate (or the key would be lost).
  if (context.code === 'Space' && INTERACTIVE_TAGS.has(tag)) return false;

  return true;
}
