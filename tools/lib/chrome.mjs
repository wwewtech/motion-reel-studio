/**
 * Минимальный Chrome DevTools Protocol клиент для служебных скриптов репозитория.
 *
 * Запускает локальный Chrome/Edge в headless-режиме через `--remote-debugging-pipe`
 * (без TCP-порта), открывает вкладку и даёт три операции: перейти на страницу,
 * выполнить JS в странице и снять скриншот. Зависимостей нет, кроме Node ≥ 20.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CANDIDATES = (() => {
  const pf = process.env.PROGRAMFILES || 'C:\\Program Files';
  const pf86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
  const local = process.env.LOCALAPPDATA || '';
  return [
    process.env.CHROME_PATH,
    process.env.CHROME,
    join(pf, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    join(pf86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    local && join(local, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    join(pf86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    join(pf, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
})();

export function findChrome() {
  const found = CANDIDATES.find((p) => existsSync(p));
  if (!found) {
    throw new Error('Chrome/Edge не найден. Укажите путь через переменную CHROME_PATH.');
  }
  return found;
}

/**
 * @param {{ args?: string[], profile?: string }} [options]
 * @returns {Promise<{ browser: Chrome, close: () => Promise<void> }>}
 */
export async function launchChrome(options = {}) {
  const exe = findChrome();
  const profile = options.profile ?? mkdtempSync(join(tmpdir(), 'mrs-chrome-'));
  mkdirSync(profile, { recursive: true });
  const args = [
    '--headless=new',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--hide-scrollbars',
    '--mute-audio',
    '--remote-debugging-pipe',
    `--user-data-dir=${profile}`,
    // GitHub runners restrict unprivileged user namespaces often enough that
    // Chrome's own sandbox fails to start; CI runs throwaway pages against a
    // trusted local build, so it can run without it.
    ...(process.env.CI ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
    ...(options.args ?? []),
    'about:blank',
  ];
  const child = spawn(exe, args, {
    stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });

  let nextId = 1;
  const pending = new Map();
  const listeners = new Set();
  let closed = false;
  let buffer = '';

  const failAll = (why) => {
    if (closed) return;
    closed = true;
    for (const { reject } of pending.values()) reject(new Error(why));
    pending.clear();
  };

  child.stdio[4].setEncoding('utf8');
  child.stdio[4].on('data', (chunk) => {
    buffer += chunk;
    const parts = buffer.split('\0');
    buffer = parts.pop() ?? '';
    for (const raw of parts) {
      if (!raw) continue;
      let message;
      try {
        message = JSON.parse(raw);
      } catch {
        continue;
      }
      if (message.id && pending.has(message.id)) {
        const { resolve, reject } = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) reject(new Error(`${message.error.message ?? 'CDP error'}`));
        else resolve(message.result);
      } else if (message.method) {
        for (const listener of listeners) listener(message);
      }
    }
  });
  child.stdio[4].on('end', () => failAll('Chrome закрыл канал'));
  child.stdio[3].on('error', () => failAll('Канал к Chrome недоступен'));
  child.on('error', (error) => failAll(`Chrome не запустился: ${error.message}`));
  child.on('exit', (code) => failAll(`Chrome завершился с кодом ${code}`));

  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      if (closed) {
        reject(new Error('Chrome уже закрыт'));
        return;
      }
      const id = nextId++;
      pending.set(id, { resolve, reject });
      const payload = JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) });
      child.stdio[3].write(`${payload}\0`);
    });

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params = {}) => send(method, params, sessionId);

  const waitForEvent = (method, timeoutMs) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        listeners.delete(listener);
        reject(new Error(`Не дождались ${method} за ${timeoutMs} мс`));
      }, timeoutMs);
      const listener = (message) => {
        if (message.method !== method) return;
        clearTimeout(timer);
        listeners.delete(listener);
        resolve(message.params);
      };
      listeners.add(listener);
    });

  await call('Page.enable');
  await call('Runtime.enable');

  const browser = {
    call,
    async goto(url) {
      const loaded = waitForEvent('Page.loadEventFired', 60000);
      await call('Page.navigate', { url });
      await loaded;
    },
    async viewport(width, height, deviceScaleFactor = 1) {
      await call('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor,
        mobile: false,
      });
    },
    async evaluate(expression) {
      const { result, exceptionDetails } = await call('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (exceptionDetails) {
        throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      }
      return result.value;
    },
    async screenshot(format = 'png') {
      const { data } = await call('Page.captureScreenshot', { format });
      return Buffer.from(data, 'base64');
    },
  };

  return {
    browser,
    async close() {
      try {
        await send('Browser.close');
      } catch {
        /* процесс уже закрыт */
      }
      await new Promise((resolve) => {
        if (child.exitCode !== null) return resolve();
        const timer = setTimeout(() => {
          child.kill();
          resolve();
        }, 3000);
        child.once('exit', () => {
          clearTimeout(timer);
          resolve();
        });
      });
    },
  };
}
