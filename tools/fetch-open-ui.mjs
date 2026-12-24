#!/usr/bin/env node
/**
 * Builds the local index of 21ar/open-ui references.
 *
 *   node tools/fetch-open-ui.mjs            # writes public/assets/open-ui/catalog.json
 *
 * Open UI has no declared licence at the time of writing, so this repository
 * stores only a compact factual index (ids, titles, apps, tags, links, sizes)
 * and never copies its media or guide text. Posters, recordings and design
 * guides are loaded from the original hosts at runtime; see docs/ASSETS.md.
 *
 * The upstream commit is pinned. Run the script again after bumping COMMIT.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const UPSTREAM = 'https://github.com/21ar/open-ui';
const COMMIT = 'e12565d59c7d980fa5bb6c4682a8d550dbc22db5';
const SECTIONS = ['shots', 'appsites', 'motion'];

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outFile = join(root, 'public', 'assets', 'open-ui', 'catalog.json');
const detailsFile = join(root, 'public', 'assets', 'open-ui', 'details.json');

function rawUrl(path) {
  return `https://raw.githubusercontent.com/21ar/open-ui/${COMMIT}/${path}`;
}

async function readJson(path) {
  const url = rawUrl(path);
  console.log('fetching', url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} — ${url}`);
  }
  return response.json();
}

function pickPoster(record) {
  const fields = record.fields ?? {};
  if (typeof fields['Poster URL'] === 'string' && fields['Poster URL']) {
    return fields['Poster URL'];
  }
  const style = typeof fields['player.style'] === 'string' ? fields['player.style'] : '';
  const stylePoster = style.match(/poster="([^"]+)"/)?.[1];
  if (stylePoster) return stylePoster;
  const media = record.media ?? [];
  const first = media.find(
    (item) => typeof item?.quality === 'string' && item.quality.startsWith('PNG'),
  );
  return first?.source_url || first?.url || '';
}

function pickVideo(record) {
  const fields = record.fields ?? {};
  if (typeof fields['Video URL'] === 'string' && fields['Video URL']) {
    return fields['Video URL'];
  }
  const style = typeof fields['player.style'] === 'string' ? fields['player.style'] : '';
  return style.match(/<source[^>]+src="([^"]+)"/)?.[1] ?? '';
}

function pickVideoMeta(record) {
  return (record.media ?? []).find((item) => item?.quality && typeof item.quality === 'object')
    ?.quality;
}

function buildEntry(record, section) {
  const meta = pickVideoMeta(record) ?? {};
  const tags = Array.isArray(record.Interaction)
    ? record.Interaction
    : Array.isArray(record.motion_tags)
      ? record.motion_tags
      : [];
  const poster = pickPoster(record);
  const video = pickVideo(record);
  return {
    ref: String(record.reference_code ?? ''),
    section,
    title: String(record.title ?? ''),
    app: String(record.app ?? ''),
    category: record.Category ?? null,
    tags,
    poster,
    video,
    duration: typeof meta.duration === 'string' ? Number(meta.duration) : null,
    size: meta.width && meta.height ? `${meta.width}x${meta.height}` : null,
  };
}

/**
 * Descriptions and prompts are text, not media, and they are ~2.7 MB for the
 * whole catalogue. They live in a separate JSON that the dialog fetches on
 * demand, so opening the gallery stays cheap.
 */
function buildDetails(record) {
  const fields = record.fields ?? {};
  const text = (key) => (typeof fields[key] === 'string' ? fields[key] : '');
  return {
    slug: text('Slug'),
    short: text('Short Description'),
    long: text('Long Description'),
    prompt: text('Prompt'),
  };
}

async function main() {
  const entries = [];
  const details = {};
  const counts = {};
  for (const section of SECTIONS) {
    const records = await readJson(`library/index/${section}.json`);
    counts[section] = records.length;
    entries.push(...records.map((record) => buildEntry(record, section)));
    for (const record of records) {
      const ref = String(record.reference_code ?? '');
      if (!ref) continue;
      details[ref] = buildDetails(record);
    }
  }

  const seen = new Set();
  for (const entry of entries) {
    if (!entry.ref) throw new Error(`Missing reference code: ${entry.title}`);
    if (seen.has(entry.ref)) throw new Error(`Duplicate reference code: ${entry.ref}`);
    seen.add(entry.ref);
    if (!entry.title || !entry.app) throw new Error(`Incomplete record: ${entry.ref}`);
    if (!entry.poster || !entry.video) throw new Error(`Missing media: ${entry.ref}`);
  }

  const catalog = {
    schema: 'open-ui-index/1',
    source: UPSTREAM,
    commit: COMMIT,
    counts,
    entries,
  };
  mkdirSync(dirname(outFile), { recursive: true });
  const json = JSON.stringify(catalog);
  writeFileSync(outFile, json);
  const detailsJson = JSON.stringify({ schema: 'open-ui-details/1', commit: COMMIT, details });
  writeFileSync(detailsFile, detailsJson);
  console.log(
    `\n${entries.length} entries (${counts.shots} shots, ${counts.appsites} sites, ${counts.motion} motion)`,
  );
  console.log(`written ${outFile} · ${(json.length / 1024).toFixed(0)} KB`);
  console.log(`written ${detailsFile} · ${(detailsJson.length / 1024).toFixed(0)} KB`);
}

main().catch((error) => {
  console.error(`\nOpen UI index failed: ${error.message}`);
  process.exit(1);
});
