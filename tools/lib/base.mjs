/**
 * Reads the mount prefix for the browser smoke scripts.
 *
 *   node tools/smoke.mjs --base /motion-reel-studio/
 *   APP_BASE=/motion-reel-studio/ node tools/check-en.mjs
 *
 * Defaults to `/` (root deployments, dev server, Vercel).
 */
export function resolveBase(argv = process.argv) {
  const index = argv.indexOf('--base');
  const raw = index !== -1 ? argv[index + 1] : process.env.APP_BASE;
  if (!raw || raw === '/') return '/';
  return `/${String(raw).replace(/^\/+|\/+$/g, '')}/`;
}

/** Positional arguments with `--base <value>` removed. */
export function positionalArgs(argv = process.argv) {
  const out = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--base') {
      i += 1;
      continue;
    }
    out.push(argv[i]);
  }
  return out;
}
