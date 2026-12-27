#!/usr/bin/env node
/**
 * Builds the studio with the GitHub Pages project prefix and publishes it to
 * the `gh-pages` branch.
 *
 *   npm run deploy:pages
 *   node tools/deploy-pages.mjs --base /custom-prefix/ --branch gh-pages
 *
 * The script builds into dist/, copies the output into a throwaway git repo
 * (so the large media files never land in main's history), commits and
 * force-pushes that single commit to the publishing branch. GitHub Pages is
 * configured to serve the branch root.
 *
 * Requirements: git credentials that can push the repository (the GitHub CLI
 * credential helper counts) and a Pages site whose source is the same branch.
 */
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIST = join(ROOT, 'dist');

/** Runs a command and exits on a non-zero status. */
function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? ROOT,
    env: { ...process.env, ...(options.env ?? {}) },
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    console.error(`\nНе удалось выполнить: ${command} ${args.join(' ')}`);
    process.exit(result.status ?? 1);
  }
}

function parseArgs(argv) {
  // npm swallows flags passed after `--`, so custom values are read here from
  // direct node invocation or from APP_BASE / PAGES_BRANCH in the environment.
  const args = {
    base: process.env.APP_BASE || '/motion-reel-studio/',
    branch: process.env.PAGES_BRANCH || 'gh-pages',
    siteUrl: process.env.SITE_URL || '',
  };
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--base') args.base = argv[++i];
    else if (key === '--branch') args.branch = argv[++i];
    else if (key === '--site-url') args.siteUrl = argv[++i];
    else if (key === '--help' || key === '-h') {
      console.log(
        'Usage: node tools/deploy-pages.mjs [--base /motion-reel-studio/] [--branch gh-pages] [--site-url https://…]',
      );
      process.exit(0);
    }
  }
  args.base = `/${String(args.base).replace(/^\/+|\/+$/g, '')}/`;
  return args;
}

function gitConfig(key) {
  const result = spawnSync('git', ['config', '--get', key], { cwd: ROOT, encoding: 'utf8' });
  return result.status === 0 ? result.stdout.trim() : '';
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  console.log(`Сборка с base=${args.base}…`);
  // An empty SITE_URL would become the literal canonical origin in vite.config.ts;
  // only forward it when the caller set a real one.
  const env = {};
  if (args.siteUrl) env.SITE_URL = args.siteUrl;
  else if (process.env.SITE_URL) env.SITE_URL = process.env.SITE_URL;
  // Use the local binaries directly: `npx tsc.cmd` under spawnSync is fragile
  // on Windows, while `node node_modules/...` resolves the same tools anywhere.
  run(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit'], { env });
  run(process.execPath, ['node_modules/vite/bin/vite.js', 'build', `--base=${args.base}`], { env });
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('После сборки нет dist/index.html.');
    process.exit(1);
  }

  // `.nojekyll` is copied from public/; make sure it is present for Pages.
  writeFileSync(join(DIST, '.nojekyll'), '');

  // Fail before publishing when the build would ship a root-absolute asset
  // path under a project prefix. The static agent manifest is the one public
  // file with embedded paths; vite.config.ts rewrites it for the base.
  if (args.base !== '/') {
    const manifestFile = join(DIST, 'assets', 'agent-component-manifest.json');
    if (existsSync(manifestFile)) {
      const manifest = readFileSync(manifestFile, 'utf8');
      try {
        JSON.parse(manifest);
      } catch {
        console.error('Собранный agent-component-manifest.json — невалидный JSON.');
        process.exit(1);
      }
      if (/(^|[^\w.~-])\/assets\//.test(manifest)) {
        console.error(`Манифест содержит пути без префикса ${args.base}; публикация остановлена.`);
        process.exit(1);
      }
    }
    const index = readFileSync(join(DIST, 'index.html'), 'utf8');
    if (!index.includes(`${args.base}assets/`)) {
      console.error(`index.html не содержит собранных ассетов под ${args.base}.`);
      process.exit(1);
    }
  }

  const temp = mkdtempSync(join(tmpdir(), 'mrs-pages-'));
  try {
    const remote = spawnSync('git', ['remote', 'get-url', 'origin'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).stdout.trim();
    if (!remote) {
      console.error('У репозитория нет remote origin.');
      process.exit(1);
    }
    run('git', ['init', '-q'], { cwd: temp });
    // The temp repo is outside the project's .gitattributes; keep the built
    // files byte-for-byte equal to dist/ on every host.
    run('git', ['config', 'core.autocrlf', 'false'], { cwd: temp });
    run('git', ['checkout', '-q', '-b', args.branch], { cwd: temp });
    run('git', ['remote', 'add', 'origin', remote], { cwd: temp });
    cpSync(DIST, temp, { recursive: true });

    const name = gitConfig('user.name') || process.env.GIT_AUTHOR_NAME || 'Motion Reel Studio';
    const email =
      gitConfig('user.email') ||
      process.env.GIT_AUTHOR_EMAIL ||
      'motion-reel-studio@users.noreply.github.com';
    run('git', ['config', 'user.name', name], { cwd: temp });
    run('git', ['config', 'user.email', email], { cwd: temp });
    run('git', ['add', '-A'], { cwd: temp });
    run('git', ['commit', '-q', '-m', `deploy: Motion Reel Studio (${args.branch})`], {
      cwd: temp,
    });
    console.log(`Публикация ${args.branch}…`);
    run('git', ['push', '--force', 'origin', `HEAD:refs/heads/${args.branch}`], { cwd: temp });
    console.log('');
    console.log('Готово. GitHub Pages обновится в течение минуты.');
    console.log(`Сайт: https://wwewtech.github.io/motion-reel-studio/`);
  } finally {
    // Best-effort cleanup: leave no temp repo behind.
    try {
      rmSync(temp, { recursive: true, force: true });
    } catch {
      // Windows occasionally holds a handle for a moment; harmless.
    }
  }
}

main();
