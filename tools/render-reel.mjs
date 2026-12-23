#!/usr/bin/env node
/**
 * Offline renderer: turns a reel into a real MP4 at 1080×1920.
 *
 *   node tools/render-reel.mjs --reel neon-audit [--fps 60] [--from 0] [--to 20]
 *                              [--out renders] [--crf 18] [--no-audio] [--keep-frames]
 *
 * How it works:
 *   1. `vite build` (unless --url is given),
 *   2. the build is served on 127.0.0.1,
 *   3. headless Chrome/Edge opens `?mode=render&reel=<id>&fps=<fps>`,
 *   4. the timeline is stepped frame by frame with `window.__reelRender.setTime()`,
 *      every frame is captured as PNG at 2× (1080×1920) and piped into ffmpeg,
 *   5. the reel's procedural sound track is rendered with OfflineAudioContext
 *      and muxed in.
 *
 * Requirements: Node ≥ 20.19, ffmpeg on PATH, Chrome or Edge installed.
 * Set CHROME_PATH if the browser is in a non-standard place.
 */
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome } from './lib/chrome.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const REELS = {
  limits: { title: 'Лимиты Claude Code', duration: 157.87 },
  'neon-audit': { title: 'Neon аудит', duration: 103.3 },
  'prompt-mistakes': { title: '4 ошибки в промптах', duration: 38.0 },
  'dual-review': { title: 'Ревью 3× быстрее', duration: 36.0 },
};
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function parseArgs(argv) {
  const args = {
    reel: 'neon-audit',
    fps: 60,
    from: 0,
    to: null,
    out: 'renders',
    crf: 18,
    audio: true,
    url: null,
    serve: false,
    width: 1080,
    height: 1920,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = () => argv[++i];
    switch (a) {
      case '--reel':
        args.reel = value();
        break;
      case '--fps':
        args.fps = Number(value());
        break;
      case '--from':
        args.from = Number(value());
        break;
      case '--to':
        args.to = Number(value());
        break;
      case '--out':
        args.out = value();
        break;
      case '--crf':
        args.crf = Number(value());
        break;
      case '--url':
        args.url = value();
        break;
      case '--serve':
        args.serve = true;
        break;
      case '--no-audio':
        args.audio = false;
        break;
      case '--help':
      case '-h':
        console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
        process.exit(0);
        break;
      default:
        console.error(`Неизвестный аргумент: ${a}. Смотри --help.`);
        process.exit(2);
    }
  }
  return args;
}

function serveDist(folder) {
  return new Promise((resolveServer, reject) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === '/') pathname = '/index.html';
      const file = join(folder, pathname);
      if (!file.startsWith(folder) || !existsSync(file)) {
        res.writeHead(404).end('Not found');
        return;
      }
      res.writeHead(200, {
        'content-type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(readFileSync(file));
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolveServer(server));
  });
}

function run(command, args, options = {}) {
  return new Promise((resolveRun, rejectRun) => {
    const child = spawn(command, args, {
      cwd: ROOT,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      ...options,
    });
    child.on('error', rejectRun);
    child.on('exit', (code) => {
      if (code === 0) resolveRun();
      else rejectRun(new Error(`${command} завершился с кодом ${code}`));
    });
  });
}

function assertTool(name) {
  const result = spawnSync(name, ['-version'], { stdio: 'ignore' });
  if (result.error || result.status !== 0) {
    console.error(`${name} не найден в PATH. Установите ffmpeg и повторите.`);
    process.exit(2);
  }
}

function formatSeconds(sec) {
  const s = Math.floor(sec);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const reel = REELS[args.reel];
  if (!reel) {
    console.error(`Неизвестный ролик «${args.reel}». Доступны: ${Object.keys(REELS).join(', ')}.`);
    process.exit(2);
  }
  if (![30, 60].includes(args.fps)) {
    console.error('--fps принимает 30 или 60.');
    process.exit(2);
  }
  args.to = args.to ?? reel.duration;
  if (!(args.to > args.from)) {
    console.error('--to должен быть больше --from.');
    process.exit(2);
  }
  if (args.audio) assertTool('ffmpeg');

  const outDir = resolve(ROOT, args.out);
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, `${args.reel}-${args.fps}fps.mp4`);
  const tempDir = mkdtempSync(join(tmpdir(), 'reel-render-'));
  const audioFile = join(tempDir, 'audio.wav');

  let server = null;
  let baseUrl = args.url;
  if (!baseUrl) {
    if (!args.serve) {
      console.log('Сборка проекта…');
      await run(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['vite', 'build']);
    }
    const dist = join(ROOT, 'dist');
    if (!existsSync(join(dist, 'index.html'))) {
      console.error('Нет dist/index.html. Запустите сборку или укажите --url.');
      process.exit(1);
    }
    server = await serveDist(dist);
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  }

  const totalFrames = Math.max(1, Math.round((args.to - args.from) * args.fps));
  const width = args.width;
  const height = args.height;
  const scale = width / 540;
  const started = Date.now();
  let chrome = null;
  let ffmpeg = null;

  try {
    console.log(
      `Рендер «${reel.title}» · ${args.from.toFixed(2)}–${args.to.toFixed(2)} с · ${args.fps} fps`,
    );
    console.log(`Кадр ${width}×${height}, всего ${totalFrames} кадров → ${outFile}`);
    const { browser, close } = await launchChrome({
      profile: join(tempDir, 'chrome'),
      args: [`--window-size=${width},${height}`],
    });
    chrome = { browser, close };
    const pageUrl = `${baseUrl}/?mode=render&reel=${encodeURIComponent(args.reel)}&fps=${args.fps}`;
    await chrome.browser.goto(pageUrl);
    await chrome.browser.viewport(width, height, 1);
    await new Promise((r) => setTimeout(r, 400));
    const readyState = await chrome.browser.evaluate(`(async () => {
      if (!window.__reelRender) return 'no-bridge';
      await window.__reelRender.ready();
      const rect = document.getElementById('reel-render-frame').getBoundingClientRect();
      return JSON.stringify({ x: rect.x, y: rect.y, w: rect.width, h: rect.height });
    })()`);
    if (readyState === 'no-bridge')
      throw new Error('Мост рендера не поднялся: проверьте, что сборка свежая.');
    const rect = JSON.parse(readyState);
    console.log(`Артборд ${rect.w}×${rect.h} @ ${rect.x},${rect.y}`);
    if (Math.abs(rect.w - 540) > 1 || Math.abs(rect.h - 960) > 1) {
      throw new Error(`Артборд должен быть 540×960, получено ${rect.w}×${rect.h}.`);
    }

    let audioArgs = [];
    if (args.audio) {
      process.stdout.write('Рендер звука… ');
      const audio = await chrome.browser.evaluate(`window.__reelRender.renderAudio()`);
      if (!audio) {
        console.log('OfflineAudioContext недоступен — рендер без звука.');
      } else {
        writeFileSync(audioFile, Buffer.from(audio, 'base64'));
        console.log('готово');
        audioArgs = ['-ss', String(args.from), '-t', String(args.to - args.from), '-i', audioFile];
      }
    }

    const ffmpegArgs = [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-f',
      'image2pipe',
      '-framerate',
      String(args.fps),
      '-c:v',
      'png',
      '-i',
      '-',
      ...audioArgs,
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      String(args.crf),
      '-pix_fmt',
      'yuv420p',
      '-r',
      String(args.fps),
      ...(audioArgs.length ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []),
      '-movflags',
      '+faststart',
      outFile,
    ];
    ffmpeg = spawn('ffmpeg', ffmpegArgs, { cwd: ROOT, stdio: ['pipe', 'inherit', 'inherit'] });
    const ffmpegExit = new Promise((resolveExit, rejectExit) => {
      ffmpeg.on('error', rejectExit);
      ffmpeg.on('exit', (code) => {
        if (code === 0) resolveExit();
        else rejectExit(new Error(`ffmpeg завершился с кодом ${code}`));
      });
    });

    for (let i = 0; i < totalFrames; i++) {
      const time = args.from + i / args.fps;
      await chrome.browser.evaluate(`window.__reelRender.setTime(${time})`);
      const png = await chrome.browser.call('Page.captureScreenshot', {
        format: 'png',
        clip: { x: rect.x, y: rect.y, width: rect.w, height: rect.h, scale },
        captureBeyondViewport: false,
      });
      const buffer = Buffer.from(png.data, 'base64');
      if (!ffmpeg.stdin.write(buffer)) {
        await new Promise((r) => ffmpeg.stdin.once('drain', r));
      }
      if (i === 0 || i === totalFrames - 1 || (i + 1) % Math.max(1, args.fps * 5) === 0) {
        const elapsed = (Date.now() - started) / 1000;
        const rate = (i + 1) / Math.max(0.001, elapsed);
        const eta = (totalFrames - i - 1) / Math.max(0.001, rate);
        console.log(
          `  ${formatSeconds(time)} · кадр ${i + 1}/${totalFrames} · ${rate.toFixed(1)} кадр/с · осталось ~${formatSeconds(eta)}`,
        );
      }
      // Let the page's paint pipeline settle between very fast captures.
      if (i % 30 === 29) await new Promise((r) => setTimeout(r, 1));
    }
    ffmpeg.stdin.end();
    await ffmpegExit;

    const probe = spawnSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-show_entries',
        'format=duration,size:stream=codec_name,width,height,r_frame_rate,channels',
        '-of',
        'json',
        outFile,
      ],
      { encoding: 'utf8' },
    );
    console.log(`\nГотово: ${outFile}`);
    console.log(probe.stdout.trim());
    console.log(`Итого ${((Date.now() - started) / 60000).toFixed(1)} мин.`);
  } finally {
    if (ffmpeg && ffmpeg.exitCode === null) ffmpeg.kill();
    if (chrome) await chrome.close();
    if (server) await new Promise((r) => server.close(r));
    rmSync(tempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(`\nРендер не удался: ${error.message}`);
  process.exit(1);
});
