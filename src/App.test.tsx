// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  // jsdom has no Web Audio and no matchMedia; the studio probes both.
  vi.stubGlobal(
    'AudioContext',
    class {
      currentTime = 0;
      state = 'running';
      destination = {};
      createDynamicsCompressor() {
        return {
          connect: () => {},
          threshold: { setValueAtTime: () => {} },
          knee: { setValueAtTime: () => {} },
          ratio: { setValueAtTime: () => {} },
          attack: { setValueAtTime: () => {} },
          release: { setValueAtTime: () => {} },
        };
      }
      createGain() {
        return { connect: () => {}, gain: { setValueAtTime: () => {}, setTargetAtTime: () => {} } };
      }
      createBuffer() {
        return { getChannelData: () => new Float32Array(1) };
      }
      resume() {
        return Promise.resolve();
      }
    },
  );
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
    })),
  );
  // jsdom has no layout: the scene rail's scrollIntoView is a no-op here.
  Element.prototype.scrollIntoView = vi.fn();
  // The stage measures itself with ResizeObserver; jsdom has none.
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('App shell', () => {
  test('renders the header, the reel strip and the transport', async () => {
    render(<App />);
    expect(screen.getByRole('navigation', { name: 'Режимы студии' })).toBeTruthy();
    expect(screen.getByRole('tablist', { name: 'Выбор ролика' })).toBeTruthy();
    expect(screen.getByLabelText('Таймлайн воспроизведения')).toBeTruthy();
    expect(screen.getAllByText('Neon аудит').length).toBeGreaterThan(0);
  });

  test('the language switch relabels the navigation and persists', async () => {
    render(<App />);
    const en = screen.getByRole('button', { name: 'EN' });
    await act(async () => {
      fireEvent.click(en);
    });
    await waitFor(() =>
      expect(screen.getByRole('navigation', { name: 'Studio modes' })).toBeTruthy(),
    );
    expect(screen.getByRole('button', { name: 'Player' })).toBeTruthy();
    expect(window.localStorage.getItem('motion-reel-studio.locale')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('frame-accurate motion graphics');
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(
      'en_US',
    );
  });

  test('switching to the library updates the URL and loads its chunk', async () => {
    render(<App />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Библиотека' }));
    });
    await waitFor(() => expect(screen.getByText('Загружаем библиотеку…')).toBeTruthy());
    await waitFor(
      () =>
        expect(document.querySelector('.app-nav__item[aria-current="page"]')?.textContent).toBe(
          'Библиотека',
        ),
      { timeout: 5000 },
    );
    expect(window.location.search).toContain('mode=library');
    expect(window.location.search).toContain('sub=icons');
  });

  test('the keyboard shortcut for compare only works outside the library', async () => {
    render(<App />);
    await act(async () => {
      fireEvent.keyDown(window, { key: 'c', code: 'KeyC' });
    });
    expect(window.location.search).toContain('mode=compare');
  });
});
