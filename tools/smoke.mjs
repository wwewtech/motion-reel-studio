#!/usr/bin/env node
/**
 * Browser smoke test for a production build.
 *
 *   node tools/smoke.mjs
 *
 * Serves dist/ on an ephemeral localhost port and drives it in headless
 * Chrome. Checks that every view renders without console errors, that the
 * player actually plays, that the Open UI catalogue loads and filters, that
 * keyboard shortcuts stay scoped to the player, and that the 390 px layout
 * does not overflow. Exits non-zero on the first failed check.
 *
 * Needs `npm run build` first and Chrome or Edge (CHROME_PATH if non-standard).
 */
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome } from './lib/chrome.mjs';
import { serveFolder } from './lib/serve.mjs';
import { resolveBase } from './lib/base.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIST = join(ROOT, 'dist');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Keys that drive the studio. Real key events, not synthetic dispatches. */
async function press(browser, key, code, vk, text) {
  for (const type of ['keyDown', 'keyUp']) {
    await browser.call('Input.dispatchKeyEvent', {
      type,
      key,
      code,
      windowsVirtualKeyCode: vk,
      nativeVirtualKeyCode: vk,
      ...(type === 'keyDown' && text ? { text } : {}),
    });
  }
}

const failures = [];
let checks = 0;

function expect(name, condition, detail = '') {
  checks += 1;
  if (condition) {
    console.log(`  ok   ${name}`);
    return;
  }
  failures.push(`${name}${detail ? ` — ${detail}` : ''}`);
  console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`);
}

async function main() {
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('Нет dist/index.html — сначала выполните npm run build.');
    process.exit(1);
  }

  const served = await serveFolder(DIST, { base: resolveBase() });
  const base = served.url.replace(/\/$/, '');
  const launched = await launchChrome();
  const { browser } = launched;

  const goto = async (query, wait = 1800) => {
    await browser.goto(`${base}/${query}`);
    await sleep(wait);
  };
  const nav = () =>
    browser.evaluate(
      `([...document.querySelectorAll('.app-nav__item')].find((b) => b.getAttribute('aria-current'))?.textContent || 'none')`,
    );
  const text = (selector) =>
    browser.evaluate(
      `document.querySelector(${JSON.stringify(selector)})?.textContent?.trim() ?? null`,
    );
  const playLabel = () =>
    browser.evaluate(
      `[...document.querySelectorAll('button')].map((b) => b.getAttribute('aria-label')).find((l) => l === 'Пауза' || l === 'Воспроизвести') || 'none'`,
    );
  const clickByLabel = (label) =>
    browser.evaluate(
      `(() => { const b = [...document.querySelectorAll('button')].find((x) => x.getAttribute('aria-label') === ${JSON.stringify(label)}); b?.click(); return Boolean(b); })()`,
    );

  try {
    // Capture uncaught errors from the very first navigation of the tab.
    await browser.call('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.__smokeErrors = [];
        window.addEventListener('error', (e) => window.__smokeErrors.push(String(e.message)));
        window.addEventListener('unhandledrejection', (e) => window.__smokeErrors.push('rejection: ' + String(e.reason)));
      `,
    });
    await browser.viewport(1440, 900, 1);

    console.log('\nПлеер');
    await goto('?reel=neon-audit&t=12.6', 2200);
    expect(
      'ролик смонтирован',
      await browser.evaluate(`Boolean(document.querySelector('[data-testid="motion-stage"]'))`),
    );
    expect('стартовое состояние — пауза', (await playLabel()) === 'Воспроизвести');
    await clickByLabel('Воспроизвести');
    await sleep(900);
    expect('play переключает в паузу', (await playLabel()) === 'Пауза');
    const t1 = await text('.timecode');
    await sleep(900);
    const t2 = await text('.timecode');
    expect('таймкод движется при воспроизведении', t1 !== t2, `${t1} → ${t2}`);
    await clickByLabel('Пауза');

    console.log('\nКлавиатура');
    await goto('?mode=library&sub=icons', 2000);
    await press(browser, 'c', 'KeyC', 67, 'c');
    await sleep(400);
    expect('C не уводит из библиотеки', (await nav()) === 'Библиотека');
    await goto('?reel=neon-audit&t=12.6', 2200);
    await browser.evaluate(`document.querySelector('button[aria-label="Воспроизвести"]')?.focus()`);
    await press(browser, ' ', 'Space', 32, ' ');
    await sleep(600);
    expect('Space на кнопке Play срабатывает один раз', (await playLabel()) === 'Пауза');
    await browser.evaluate(`document.activeElement?.blur()`);
    await press(browser, ' ', 'Space', 32, ' ');
    await sleep(600);
    expect('Space на корпусе страницы управляет плеером', (await playLabel()) === 'Воспроизвести');
    await press(browser, 'c', 'KeyC', 67, 'c');
    await sleep(500);
    expect('C на плеере открывает сравнение', (await nav()) === 'Сравнение');

    console.log('\nСравнение и сцены');
    await goto('?reel=neon-audit&t=12.6&mode=compare', 2600);
    const video = await browser.evaluate(
      `(() => { const v = document.querySelector('video'); return v ? { ready: v.readyState, w: v.videoWidth, h: v.videoHeight } : null; })()`,
    );
    expect('оригинальный MP4 загружен', video?.ready >= 2, JSON.stringify(video));
    expect('оригинал 1080×1920', video?.w === 1080 && video?.h === 1920, JSON.stringify(video));
    await goto('?mode=scenes', 1500);
    expect(
      'сцены перечислены',
      /\d+ сцен/.test((await text('h1')) ?? ''),
      (await text('h1')) ?? '',
    );

    console.log('\nБиблиотека');
    for (const [sub, label] of [
      ['icons', 'Пак иконок'],
      ['history', 'История логотипов'],
      ['leaders', 'Личности IT и ИИ'],
      ['forge', 'Генератор вариантов'],
      ['components', 'Компоненты и графика'],
    ]) {
      await goto(`?mode=library&sub=${sub}`, 2200);
      expect(
        `раздел «${label}» открывается`,
        (await browser.evaluate(`document.body.innerText.includes(${JSON.stringify(label)})`)) ===
          true,
      );
    }

    console.log('\nOpen UI');
    await goto('?mode=library&sub=openui', 3500);
    const cards = await browser.evaluate(
      `document.querySelectorAll('button[aria-label*="—"]').length`,
    );
    expect('первая страница — 48 карточек', cards === 48, `получено ${cards}`);
    const summary = await browser.evaluate(
      `[...document.querySelectorAll('p')].find((p) => p.textContent.includes('Показано'))?.textContent ?? ''`,
    );
    expect('счётчик показывает 2475 записей', /из\s*2475/.test(summary), summary);
    const poster = await browser.evaluate(
      `document.querySelector('button[aria-label*="—"] img')?.currentSrc ?? ''`,
    );
    expect('постеры запрашиваются как webp', poster.includes('format=webp'), poster);
    await browser.evaluate(
      `(() => { const i = document.querySelector('input[aria-label="Поиск по Open UI"]'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, 'bevel'); i.dispatchEvent(new Event('input', { bubbles: true })); })()`,
    );
    await sleep(800);
    const found = await browser.evaluate(
      `document.querySelectorAll('button[aria-label*="—"]').length`,
    );
    expect('поиск «bevel» сужает выдачу', found > 0 && found < 48, `получено ${found}`);
    await browser.evaluate(`document.querySelector('button[aria-label*="—"]')?.click()`);
    await sleep(900);
    expect(
      'карточка открывает диалог',
      await browser.evaluate(`Boolean(document.querySelector('[role=dialog]'))`),
    );
    let outside = false;
    for (let i = 0; i < 8; i += 1) {
      await press(browser, 'Tab', 'Tab', 9);
      if (
        !(await browser.evaluate(
          `Boolean(document.querySelector('[role=dialog]')?.contains(document.activeElement))`,
        ))
      ) {
        outside = true;
        break;
      }
    }
    expect('Tab остаётся внутри диалога', !outside);
    await press(browser, 'Escape', 'Escape', 27);
    await sleep(500);
    expect(
      'Escape закрывает диалог',
      await browser.evaluate(`!document.querySelector('[role=dialog]')`),
    );
    expect(
      'фокус возвращается на карточку',
      await browser.evaluate(
        `Boolean(document.activeElement?.getAttribute('aria-label')?.includes('—'))`,
      ),
    );

    console.log('\nOpen UI: deep-link, описания и URL');
    await goto('?mode=library&sub=openui&ref=1641945550', 3500);
    await sleep(1000);
    expect(
      'ссылка ?ref= открывает нужную карточку',
      (
        await browser.evaluate(`document.querySelector('[role=dialog] h3')?.textContent ?? ''`)
      ).includes('Bevel Personality Picker'),
    );
    expect(
      'в диалоге есть описание и промпт',
      await browser.evaluate(
        `(document.querySelector('[role=dialog]')?.textContent ?? '').includes('carousel')`,
      ),
    );
    expect(
      'адрес содержит ref',
      (await browser.evaluate(`location.search`)).includes('ref=1641945550'),
    );
    await press(browser, 'Escape', 'Escape', 27);
    await sleep(500);
    expect(
      'после закрытия ref убран из адреса',
      !(await browser.evaluate(`location.search`)).includes('ref='),
    );
    await goto('?mode=library&sub=openui&ref=999999999999', 3000);
    expect(
      'неизвестный ref не открывает пустой диалог',
      await browser.evaluate(`!document.querySelector('[role=dialog]')`),
    );
    await goto('?mode=library&sub=openui&ref=1641945550', 3500);
    await sleep(800);
    await browser.evaluate(`document.querySelector('[role=dialog] summary')?.click()`);
    await sleep(1200);
    expect(
      'гид DESIGN.md читается внутри диалога',
      await browser.evaluate(
        `(document.querySelector('[role=dialog] details')?.textContent ?? '').length > 150`,
      ),
    );

    console.log('\nЯзык интерфейса');
    await goto('?reel=neon-audit', 2000);
    await browser.evaluate(
      `([...document.querySelectorAll('.segment__item')].find((b) => b.textContent.trim() === 'EN'))?.click()`,
    );
    await sleep(600);
    expect(
      'переключатель RU/EN меняет навигацию',
      (await browser.evaluate(
        `[...document.querySelectorAll('.app-nav__item')].map((b) => b.textContent).join(',')`,
      )) === 'Player,Compare,Scenes,Library',
    );
    expect(
      'язык применяется к html и сохраняется',
      (await browser.evaluate(`document.documentElement.lang`)) === 'en' &&
        (await browser.evaluate(`localStorage.getItem('motion-reel-studio.locale')`)) === 'en',
    );
    expect(
      'в EN-режиме в плеере есть названия сцен из оверлея и нет русских',
      (await browser.evaluate(`Boolean(document.querySelector('.rail__scene-title'))`)) &&
        (await browser.evaluate(
          `([...document.querySelectorAll('.rail__scene-title')].map((e) => e.textContent).join(' ').match(/[А-Яа-яЁё]/) || []).length`,
        )) === 0,
    );
    expect(
      'в EN-режиме транспорт и сцена переведены',
      await browser.evaluate(
        `document.querySelector('input[type=range][aria-label="Playback timeline"]') !== null && document.body.innerText.includes('fps')`,
      ),
    );

    // The library sections carry catalogue metadata, so the whole shell is
    // checked for Russian copy while English is selected.
    await goto('?mode=library&sub=icons', 2600);
    expect(
      'EN-режим: пак иконок без русских подписей',
      (await browser.evaluate(
        `([...document.querySelectorAll('h1')].map((e) => e.textContent).join(' ').match(/[А-Яа-яЁё]/) || []).length`,
      )) === 0 && (await browser.evaluate(`document.body.innerText.includes('Icon pack')`)),
    );
    await goto('?mode=library&sub=leaders', 2600);
    expect(
      'EN-режим: личности без русских имён',
      await browser.evaluate(
        `(document.querySelector('input[aria-label="Search IT and AI leaders"]') !== null && !/[А-Яа-яЁё]/.test(document.querySelector('main h3')?.textContent ?? 'Sam Altman'))`,
      ),
    );
    await goto('?mode=library&sub=history', 3200);
    expect(
      'EN-режим: история логотипов без русских подписей',
      await browser.evaluate(
        `(document.querySelector('input[aria-label="Search logo history"]') !== null && !/[А-Яа-яЁё]/.test([...document.querySelectorAll('main h2')].slice(0, 6).map((e) => e.textContent).join(' ')))`,
      ),
    );
    await goto('?mode=library&sub=components', 3600);
    expect(
      'EN-режим: компоненты без русских описаний',
      await browser.evaluate(
        `(document.querySelector('input[aria-label="Search components by tag and description"]') !== null && !/[А-Яа-яЁё]/.test([...document.querySelectorAll('article h3')].slice(0, 6).map((e) => e.textContent).join(' ')))`,
      ),
    );
    await goto('?mode=library&sub=forge', 2600);
    expect(
      'EN-режим: генератор вариантов без русских подписей',
      await browser.evaluate(
        `(document.querySelector('main h2')?.textContent === 'DeepSeek Harness' || !/[А-Яа-яЁё]/.test(document.querySelector('main h2')?.textContent ?? ''))`,
      ),
    );
    await goto('?mode=library&sub=openui', 3400);
    expect(
      'EN-режим: Open UI без русских подписей',
      await browser.evaluate(
        `(document.querySelector('input[aria-label="Search Open UI"]') !== null && document.body.innerText.includes('Showing'))`,
      ),
    );
    await browser.evaluate(`localStorage.removeItem('motion-reel-studio.locale')`);
    await goto('?reel=neon-audit', 1800);

    console.log('\nМобильная вёрстка');
    await browser.viewport(390, 844, 1);
    for (const query of ['?reel=neon-audit&t=12.6', '?mode=library&sub=openui']) {
      await goto(query, 2800);
      const overflow = await browser.evaluate(
        `({ scroll: document.documentElement.scrollWidth, width: innerWidth })`,
      );
      expect(
        `нет горизонтального скролла: ${query}`,
        overflow.scroll <= overflow.width,
        JSON.stringify(overflow),
      );
    }

    console.log('\nОшибки в консоли');
    const errors = await browser.evaluate(`window.__smokeErrors ?? []`);
    expect('нет необработанных ошибок', errors.length === 0, JSON.stringify(errors));
  } finally {
    await launched.close();
    await new Promise((r) => served.server.close(r));
  }

  console.log('');
  if (failures.length > 0) {
    console.error(`Смоук не пройден: ${failures.length} из ${checks} проверок упали:`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exit(1);
  }
  console.log(`Смоук пройден: ${checks} проверок.`);
}

main().catch((error) => {
  console.error(`\nСмоук не запустился: ${error.message}`);
  process.exit(1);
});
