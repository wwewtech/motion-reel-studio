// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, test } from 'vitest';
import { applyPageMeta } from './pageMeta';

afterEach(() => {
  document.documentElement.lang = 'ru';
  document.head
    .querySelectorAll('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]')
    .forEach((node) => node.remove());
  document.head.querySelector('link[rel="manifest"]')?.remove();
});

describe('page metadata', () => {
  test('applies the English title, description, sharing tags and manifest', () => {
    applyPageMeta('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('frame-accurate motion graphics');
    expect(document.title).not.toMatch(/[А-Яа-яЁё]/);
    const description =
      document.head.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
    expect(description).toContain('deterministic reel timeline');
    expect(description).not.toMatch(/[А-Яа-яЁё]/);
    expect(document.head.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(
      'en_US',
    );
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      document.title,
    );
    expect(
      document.head.querySelector('meta[name="twitter:description"]')?.getAttribute('content'),
    ).not.toMatch(/[А-Яа-яЁё]/);
    expect(document.head.querySelector('link[rel="manifest"]')?.getAttribute('href')).toBe(
      '/site.en.webmanifest',
    );
  });

  test('switching back to Russian restores the Russian head and manifest', () => {
    applyPageMeta('en');
    applyPageMeta('ru');
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toContain('покадровая');
    expect(document.head.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(
      'ru_RU',
    );
    expect(document.head.querySelector('link[rel="manifest"]')?.getAttribute('href')).toBe(
      '/site.webmanifest',
    );
  });

  test('the English manifest is installable and carries no Russian copy', () => {
    const manifest = JSON.parse(readFileSync('public/site.en.webmanifest', 'utf8')) as {
      lang: string;
      name: string;
      description: string;
      start_url: string;
    };
    expect(manifest.lang).toBe('en');
    expect(manifest.name).toBe('Motion Reel Studio');
    expect(manifest.description).not.toMatch(/[А-Яа-яЁё]/);
    expect(manifest.start_url).toBe('/');
  });
});
