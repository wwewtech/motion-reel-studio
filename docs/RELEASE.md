# Релизный чеклист

<p align="center"><a href="RELEASE.en.md">English</a> · <strong>Русский</strong></p>

Текущая версия: **1.1.0** (см. `package.json`, `CHANGELOG.md`).

## Как выпустить

1. Поднять версию и описать изменения:

   ```bash
   npm version minor --no-git-tag-version
   # дописать раздел ## [x.y.z] в CHANGELOG.md
   ```

2. Прогнать проверки и собрать архив:

   ```bash
   npm run check
   npm run format:check
   npm run smoke
   npm run release:pack
   ```

   `release:pack` откажется работать, если в CHANGELOG нет раздела для текущей
   версии. Архив и `.sha256` лягут в `release/` (папка в `.gitignore`).

3. Закоммитить, поставить тег и запушить:

   ```bash
   git add -A
   git commit -m "release: x.y.z"
   git tag -a vx.y.z -m "Motion Reel Studio x.y.z"
   git push && git push --follow-tags
   ```

4. Тег `v*` запускает workflow **Release**: `format:check`, `typecheck`, тесты,
   сборка, упаковка и публикация GitHub Release с архивом и SHA-256.
   Если экшены недоступны (см. «Блокеры»), архив из `release/` можно приложить
   к релизу вручную: `gh release create vx.y.z release/*.tar.gz release/*.sha256`.

## Что проверено для 1.1.0

- `tsc --noEmit` (теперь `strict: true`) — без ошибок.
- Vitest — 114 тестов в 28 файлах (включая `src/release.test.ts`,
  `src/audio/soundEngine.test.ts`, `src/components/studio/TransportBar.test.tsx`,
  `src/library/componentManifest.test.ts`, `src/library/iconExport.test.ts`,
  `src/ui/pageMeta.test.ts`).
- `npm run build` — основной бандл 594 КБ (172 КБ gzip), пак иконок 1.25 МБ
  (359 КБ gzip), оверлей переводов 134 КБ (46 КБ gzip), CSS 107 КБ (18 КБ gzip).
- `npx prettier --check .` — чисто.
- `npm run i18n:check` — все 1542 видимые строки каталога имеют английский перевод.
- `npm run smoke` — 43 проверки в headless Chrome по собранному `dist/`: плеер,
  горячие клавиши (включая `Space` на сфокусированной кнопке), сравнение 1:1,
  сцены, все разделы библиотеки, EN-режим в плеере и всех разделах библиотеки,
  Open UI (48 карточек, webp-постеры, поиск, диалог с фокус-ловушкой и возвратом
  фокуса), мобильный 390px, ошибки консоли.
- `npm run smoke:en` — EN-режим не показывает русский текст вне сцены реконструкции.
- `npm run render` (1 секунда `dual-review`, 30 fps) — MP4 с H.264/AAC.
- `npm run demo` — MP4 1080×1920 @ 60 fps, 10.0 с; GIF 200 кадров.
- Метаданные страницы, манифесты и экспортные сниппеты следуют выбранному языку
  (`npm run smoke:en` и тесты `pageMeta`, `componentManifest`, `iconExport`).
- Архив распакован в чистую папку и проверен в Chrome со статического сервера:
  Open UI и плеер работают.
- `npm audit` — 0 уязвимостей.

## Блокеры публичного релиза

- **Фотографии людей.** `public/assets/avatar-sachkov.png` и
  `public/assets/avatar-alekseev.png` — фото конкретных людей, права не
  подтверждены. Они вшиты в кадры реконструкций и в `docs/demo/`,
  `docs/screenshots/`. Перед публичным релизом нужно либо получить разрешение,
  либо заменить аватары (и переснять демо/скриншоты).
- **Лицензия Open UI.** В репозитории-источнике нет LICENSE. Вендорен только
  индекс метаданных; медиа и гиды грузятся с исходных хостов. Перед публичным
  релизом желательно получить письменное разрешение или убрать раздел —
  подробности в [open-ui.md](open-ui.md).
- **GitHub Actions.** Приватный репозиторий не запускает workflow:
  «recent account payments have failed or your spending limit needs to be
  increased». Публичные репозитории получают бесплатные стандартные раннеры,
  но это не гарантия — проверьте Billing после смены видимости. `npm run
release:pack` работает локально и от Actions не зависит.

## Известные ограничения

- Рендер и `npm run demo` требуют `ffmpeg` и Chrome/Edge.
- Минимальный Node — 22.12 (требование Vitest 5); проверено на 22.16 и 24.11.
- Шрифты Google Fonts грузятся из сети; офлайн-режим не гарантирует их вид.
- Медиа Open UI доступно только пока живы его CDN; при недоступности карточка
  показывает ошибку, а не подменяет данные.
