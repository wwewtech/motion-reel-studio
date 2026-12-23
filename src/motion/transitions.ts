import type React from 'react';
import { easeOutCubic, type TransitionStyle } from './timeline';

/**
 * Transition definitions for the reconstructed reel frames.
 *
 * `getTransitionVariants` is what motion/react uses for the live editor.
 * `frameTransitionStyle` is the same entrance transition expressed as plain
 * CSS at a given progress, used by the offline renderer (`?mode=render`) so a
 * frame captured at time T is always the same picture.
 */
export function getTransitionVariants(style: TransitionStyle) {
  switch (style) {
    case 'whipLeft':
      return {
        initial: { opacity: 0, x: 70, filter: 'blur(14px)' },
        animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, x: -70, filter: 'blur(14px)' },
      };
    case 'whipRight':
      return {
        initial: { opacity: 0, x: -70, filter: 'blur(14px)' },
        animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, x: 70, filter: 'blur(14px)' },
      };
    case 'zoomBlur':
      return {
        initial: { opacity: 0, scale: 0.94, filter: 'blur(12px)' },
        animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        exit: { opacity: 0, scale: 1.05, filter: 'blur(12px)' },
      };
    default:
      return {
        initial: { opacity: 0, y: 12, filter: 'blur(10px)' },
        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, y: -12, filter: 'blur(10px)' },
      };
  }
}

/** The entrance transition at normalized progress 0..1, as plain CSS. */
export function frameTransitionStyle(
  style: TransitionStyle,
  progress: number,
): React.CSSProperties {
  const p = easeOutCubic(Math.max(0, Math.min(1, progress)));
  const inv = 1 - p;
  const base: React.CSSProperties = { opacity: p, willChange: 'auto' };
  if (style === 'whipLeft') {
    return {
      ...base,
      transform: `translate3d(${(70 * inv).toFixed(2)}px, 0, 0)`,
      filter: `blur(${(14 * inv).toFixed(2)}px)`,
    };
  }
  if (style === 'whipRight') {
    return {
      ...base,
      transform: `translate3d(${(-70 * inv).toFixed(2)}px, 0, 0)`,
      filter: `blur(${(14 * inv).toFixed(2)}px)`,
    };
  }
  if (style === 'zoomBlur') {
    return {
      ...base,
      transform: `scale(${(0.94 + 0.06 * p).toFixed(4)})`,
      filter: `blur(${(12 * inv).toFixed(2)}px)`,
    };
  }
  return {
    ...base,
    transform: `translate3d(0, ${(12 * inv).toFixed(2)}px, 0)`,
    filter: `blur(${(10 * inv).toFixed(2)}px)`,
  };
}
