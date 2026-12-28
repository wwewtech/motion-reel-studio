# Ассеты и их лицензии

<p align="center"><a href="ASSETS.en.md">English</a> · <strong>Русский</strong></p>

Код проекта — MIT ([LICENSE](../LICENSE)). Всё, что лежит в `public/assets/`,
пришло из сторонних открытых наборов и **сохраняет лицензии своих источников**.

## Иконки и логотипы

| Набор             | Файлы                                   | Источник                                                                                                                                                                               | Лицензия                      |
| ----------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Lobe Icons        | `public/assets/lobe-icons/` (1030)      | [@lobehub/icons-static-svg](https://github.com/lobehub/lobe-icons) v1.107.0                                                                                                            | MIT                           |
| Simple Icons      | `src/library/brandIconsData.ts`         | [simple-icons](https://simpleicons.org) v16.39.0                                                                                                                                       | CC0-1.0                       |
| Lucide            | `src/library/lucideIconsData.ts`        | [lucide-react](https://lucide.dev) v0.546.0                                                                                                                                            | ISC                           |
| Modern AI         | `public/assets/modern-ai/` (184)        | официальные домены ([MiniMax](https://github.com/MiniMax-AI/minimax-code), [DeepSeek](https://github.com/deepseek-ai/deepseek-harness), [svgl](https://github.com/pheralb/svgl) и др.) | MIT / CC0-1.0                 |
| Ecosystem         | `public/assets/ecosystem-icons/` (217)  | [homarr-labs/dashboard-icons](https://github.com/homarr-labs/dashboard-icons), [Iconify](https://iconify.design), Devicon, Wikimedia Commons                                           | CC0-1.0 / MIT / Public Domain |
| Social (RU)       | `public/assets/social-icons/` (252)     | [russian-brand-logos](https://github.com/arturablyazov5-glitch/russian-brand-logos), [VKCOM/icons](https://github.com/VKCOM/icons), Wikimedia Commons                                  | MIT / Public Domain           |
| История логотипов | `public/assets/logo-history/` (604)     | Wikimedia Commons и официальные сайты брендов — на каждую эру есть ссылка на источник в `logoHistoryData.ts`                                                                           | Public Domain / trademarks    |
| Портреты          | `public/assets/leaders/` (101)          | Wikimedia Commons через Wikipedia REST API                                                                                                                                             | Public Domain / CC BY-SA      |
| Маскот            | `src/components/motion/PixelMascot.tsx` | нарисован в проекте                                                                                                                                                                    | MIT                           |

Логотипы и товарные знаки остаются собственностью их владельцев. Проект
не заявляет прав на бренды — наборы собраны для удобства реконструкции motion-графики.

## ⚠️ Фотографии в роликах

Два файла используются как аватары в сценах роликов:

- `public/assets/avatar-sachkov.png`
- `public/assets/avatar-alekseev.png`

Это фотографии конкретных людей. Права на них **не подтверждены**: они
используются как часть реконструкции роликов, демо и скриншотов. Если вы
правообладатель и хотите, чтобы фотографию убрали, откройте issue или
напишите мейнтейнеру — файл заменят.

## Видео

| Файл                                              | Что это                       | Размер |
| ------------------------------------------------- | ----------------------------- | ------ |
| `public/assets/reference/reel-1-agent-limits.mp4` | референс ролика №1, 1080×1920 | 28 МБ  |
| `public/assets/reference/reel-2-neon-audit.mp4`   | референс ролика №2, 1080×1920 | 36 МБ  |

Видео лежат в репозитории, чтобы после клона всё работало сразу.
Они нужны для вкладки «Сравнение 1:1».

## Open UI

Публичный индекс `public/assets/open-ui/catalog.json` (2 475 записей) собран из
[21ar/open-ui](https://github.com/21ar/open-ui), коммит `e12565d5`. В репозитории
лежат только метаданные; постеры, MP4 и гиды грузятся с исходных хостов по
ссылкам. **Лицензия upstream не заявлена** — подробности и условия пересборки
в [docs/open-ui.md](open-ui.md).

## Как добавить ассет

1. Проверьте лицензию источника — она должна позволять redistributing.
2. Положите файл в нужную папку `public/assets/<набор>/`.
3. Добавьте запись в соответствующий `src/library/*Data.ts` **с указанием источника и лицензии в комментарии**.
4. Обновите `src/library/componentRegistry.ts` / `iconCatalog.ts`, если ассет попадает в каталог.
5. Прогнайте `npm test` — есть тест на синхронность статического манифеста с реестром.

## Шрифты

Manrope, JetBrains Mono и Playfair Display подключаются с Google Fonts
(SIL Open Font License 1.1) и не раздаются из репозитория.
