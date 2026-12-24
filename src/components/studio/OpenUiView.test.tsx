// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { OpenUiView } from './OpenUiView';
import { OPEN_UI_COMMIT } from '../../library/openUiCatalog';

const catalog = {
  schema: 'open-ui-index/1',
  source: 'https://github.com/21ar/open-ui',
  commit: OPEN_UI_COMMIT,
  counts: { shots: 1, appsites: 1, motion: 0 },
  entries: [
    {
      ref: '111111',
      section: 'shots',
      title: 'Bevel Picker',
      app: 'Bevel',
      category: 'Health',
      tags: ['Onboarding', 'Swipe'],
      poster: 'https://cdn.test/poster.png',
      video: 'https://cdn.test/video.mp4',
      duration: 12.5,
      size: '1080x1080',
    },
    {
      ref: '222222',
      section: 'appsites',
      title: 'Snow Site',
      app: 'Erlik',
      category: 'Design',
      tags: ['Scroll'],
      poster: 'https://cdn.test/poster2.png',
      video: 'https://cdn.test/video2.mp4',
      duration: null,
      size: null,
    },
  ],
};

const details = {
  schema: 'open-ui-details/1',
  commit: OPEN_UI_COMMIT,
  details: {
    '111111': {
      slug: 'bevel-picker',
      short: 'A carousel picker.',
      long: 'It swipes through orbs.',
      prompt: 'Use Open UI to look at the shot bevel-picker.',
    },
  },
};

function jsonResponse(body: unknown): Response {
  return {
    ok: true,
    status: 200,
    json: async () => body,
    text: async () => JSON.stringify(body),
  } as unknown as Response;
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string) => {
      const url = String(input);
      if (url.includes('catalog.json')) return jsonResponse(catalog);
      if (url.includes('details.json')) return jsonResponse(details);
      throw new Error(`unexpected fetch: ${url}`);
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('OpenUiView', () => {
  test('shows the gallery, filters by query and opens a card with its description', async () => {
    render(<OpenUiView />);
    await waitFor(() => expect(screen.getByText('Bevel Picker')).toBeTruthy());
    expect(screen.getByLabelText('Поиск по Open UI')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Поиск по Open UI'), {
      target: { value: 'snow' },
    });
    expect(screen.queryByText('Bevel Picker')).toBeNull();
    expect(screen.getByText('Snow Site')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Поиск по Open UI'), { target: { value: 'bevel' } });
    fireEvent.click(screen.getByText('Bevel Picker'));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeTruthy());
    await waitFor(() => expect(screen.getByText('A carousel picker.')).toBeTruthy());
    expect(screen.getByText('Use Open UI to look at the shot bevel-picker.')).toBeTruthy();
    expect(screen.getByRole('dialog').getAttribute('aria-modal')).toBe('true');
    expect(document.body.contains(screen.getByText('It swipes through orbs.'))).toBe(true);
  });

  test('Escape closes the dialog', async () => {
    render(<OpenUiView initialRef="222222" />);
    await waitFor(() => expect(screen.getByRole('dialog')).toBeTruthy());
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  test('a failed catalogue load can be retried', async () => {
    vi.resetModules();
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('сеть недоступна');
      }),
    );
    const { OpenUiView: FreshOpenUiView } = await import('./OpenUiView');
    render(<FreshOpenUiView />);
    await waitFor(() => expect(screen.getByText('Каталог Open UI не загрузился')).toBeTruthy());
    expect(screen.getByText('сеть недоступна')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Повторить' })).toBeTruthy();
  });
});
