// One-off bulk translation helper: fills src/i18n/dataEn.ts from the Russian
// strings collected by tools/i18n-coverage. Not part of the npm scripts — kept
// for provenance so a reviewer can see how the overlay was produced.
//
// Resume-safe: each batch is cached in `.taste-skill/i18n-cache.json`.
// Primary engine is the unofficial Google Translate endpoint; when it rate
// limits, the helper falls back to MyMemory (500-character requests).
//
// Usage: node tools/i18n-translate.mjs [--dry]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const keys = JSON.parse(readFileSync(path.join(root, '.taste-skill/overlay-keys.json'), 'utf8'));
const cachePath = path.join(root, '.taste-skill/i18n-cache.json');
const cache = existsSync(cachePath) ? JSON.parse(readFileSync(cachePath, 'utf8')) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Short single-word tags and a few sentences the engine left in Russian.
 * Reviewed by hand; these win over whatever is in the cache.
 */
const MANUAL = {
  орбита: 'orbit',
  отчёт: 'report',
  ошибки: 'errors',
  пайплайн: 'pipeline',
  папки: 'folders',
  переключатель: 'switcher',
  переход: 'transition',
  персонаж: 'character',
  'пиксель-арт': 'pixel art',
  плазма: 'plasma',
  план: 'plan',
  подкаст: 'podcast',
  подложка: 'backdrop',
  подписка: 'subscription',
  подсветка: 'highlight',
  портрет: 'portrait',
  пост: 'post',
  поток: 'stream',
  правила: 'rules',
  презентация: 'presentation',
  приложения: 'apps',
  прогресс: 'progress',
  проекты: 'projects',
  промпт: 'prompt',
  пруф: 'proof',
  пуши: 'push notifications',
  ревью: 'review',
  регионы: 'regions',
  редакция: 'editorial',
  рейтинг: 'rating',
  релизы: 'releases',
  репозитории: 'repositories',
  репозиторий: 'repository',
  россия: 'russia',
  рост: 'growth',
  сайт: 'website',
  'саунд-дизайн': 'sound design',
  'светлая-тема': 'light theme',
  сетка: 'grid',
  сканер: 'scanner',
  сканирование: 'scanning',
  скидка: 'discount',
  склейка: 'splice',
  скринкаст: 'screencast',
  скриншот: 'screenshot',
  смартфон: 'smartphone',
  совет: 'tip',
  сообщения: 'messages',
  соцсети: 'social networks',
  спектр: 'spectrum',
  спикер: 'speaker',
  спиннер: 'spinner',
  список: 'list',
  сплит: 'split',
  сравнение: 'comparison',
  ссылка: 'link',
  статус: 'status',
  стек: 'stack',
  степпер: 'stepper',
  стикеры: 'stickers',
  стрелка: 'arrow',
  субтитры: 'subtitles',
  схема: 'diagram',
  счётчик: 'counter',
  сша: 'usa',
  таймлайн: 'timeline',
  тариф: 'plan',
  твит: 'tweet',
  терминал: 'terminal',
  титр: 'title card',
  токены: 'tokens',
  тренд: 'trend',
  туториал: 'tutorial',
  уведомления: 'notifications',
  усилие: 'effort',
  ускорение: 'acceleration',
  финал: 'outro',
  фокус: 'focus',
  фон: 'background',
  характеристики: 'specs',
  хоткей: 'hotkey',
  хронология: 'timeline',
  хук: 'hook',
  цена: 'price',
  цитата: 'quote',
  цифры: 'numbers',
  чат: 'chat',
  чеклист: 'checklist',
  шаги: 'steps',
  шторка: 'drawer',
  экономия: 'savings',
  экосистема: 'ecosystem',
  '−83% токенов': '−83% tokens',
  '−83% токенов на задачу': '−83% tokens per task',
  'Редакционная карточка с зачёркнутым тезисом и наклонными жёлтыми стикерами.':
    'Editorial card with a struck-through thesis and slanted yellow stickers.',
};

Object.assign(cache, MANUAL);
writeFileSync(cachePath, JSON.stringify(cache), 'utf8');

const MARKER = /⟦(\d+)⟧ ([^\n]*)/g;

function parseMarkers(text, expected) {
  const parsed = new Map();
  for (const m of text.matchAll(MARKER)) parsed.set(Number(m[1]), m[2].trim());
  for (let i = 0; i < expected; i++) {
    if (!parsed.has(i)) throw new Error(`markers ${parsed.size}/${expected}`);
  }
  return parsed;
}

async function translateGoogle(items) {
  const joined = items.map((t, i) => `⟦${i}⟧ ${t}`).join('\n');
  const res = await fetch(
    'https://translate.googleapis.com/translate_a/single?client=at&sl=ru&tl=en&dt=t',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8' },
      body: 'q=' + encodeURIComponent(joined),
    },
  );
  if (!res.ok) {
    const error = new Error(`HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }
  const data = await res.json();
  const parsed = parseMarkers(data[0].map((part) => part[0]).join(''), items.length);
  return items.map((_, i) => parsed.get(i));
}

async function translateMyMemory(items) {
  const joined = items.map((t, i) => `⟦${i}⟧ ${t}`).join('\n');
  const res = await fetch('https://api.mymemory.translated.net/get', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'q=' + encodeURIComponent(joined) + '&langpair=ru|en',
  });
  const data = await res.json();
  const text = data?.responseData?.translatedText ?? '';
  if (!text || /QUERY LENGTH LIMIT|MYMEMORY WARNING/.test(text)) {
    const error = new Error(`MyMemory: ${text.slice(0, 80)}`);
    error.quota = true;
    throw error;
  }
  const parsed = parseMarkers(text, items.length);
  return items.map((_, i) => parsed.get(i));
}

const chunk = (list, budget) => {
  const out = [];
  let current = [];
  let size = 0;
  for (const item of list) {
    if (current.length && (size + item.length + 8 > budget || current.length >= 25)) {
      out.push(current);
      current = [];
      size = 0;
    }
    current.push(item);
    size += item.length + 8;
  }
  if (current.length) out.push(current);
  return out;
};

async function translateBatch(items) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await translateGoogle(items);
    } catch (error) {
      if (error.status !== 429 && attempt < 2) {
        await sleep(1500);
        continue;
      }
      break;
    }
  }
  // Google rate limited: use MyMemory in 450-char pieces and retry splits.
  const out = [];
  for (const part of chunk(items, 450)) {
    try {
      out.push(...(await translateMyMemory(part)));
    } catch {
      if (part.length === 1) out.push(part[0]);
      else {
        const mid = Math.ceil(part.length / 2);
        out.push(...(await translateBatch(part.slice(0, mid))));
        out.push(...(await translateBatch(part.slice(mid))));
      }
    }
    await sleep(700);
  }
  return out;
}

const save = () => writeFileSync(cachePath, JSON.stringify(cache), 'utf8');
const pending = keys.filter((key) => !(key in cache));
const batches = chunk(pending, 400);
console.log(
  `Всего строк: ${keys.length}, уже переведено: ${keys.length - pending.length}, к переводу: ${pending.length}, партий: ${batches.length}`,
);
if (process.argv.includes('--dry')) process.exit(0);

let done = 0;
for (const batch of batches) {
  const translated = await translateBatch(batch);
  batch.forEach((src, i) => (cache[src] = translated[i]));
  save();
  done += batch.length;
  console.log(`  ${done}/${pending.length}`);
  await sleep(500);
}

const quote = (s) => {
  const escaped = s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n');
  if (escaped.includes("'") && !escaped.includes('"')) {
    return '"' + escaped + '"';
  }
  return "'" + escaped.replace(/'/g, "\\'") + "'";
};
const lines = [
  '/**',
  ' * English overlay for catalogue data. Generated and reviewed; the key is the',
  ' * exact Russian string as authored in `src/motion`, `src/library` and the kit.',
  ' * `tools/i18n-coverage.mjs` fails when a data string has no entry here.',
  ' */',
  'export const DATA_EN: Record<string, string> = {',
];
for (const key of [...keys].sort()) {
  if (typeof cache[key] !== 'string') continue;
  lines.push(`  ${quote(key)}: ${quote(cache[key])},`);
}
lines.push('};', '');
writeFileSync(path.join(root, 'src/i18n/dataEn.ts'), lines.join('\n'), 'utf8');
console.log(`Записано переводов: ${Object.keys(cache).length}`);
