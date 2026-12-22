// Verified official 1:1 SVG logos downloaded from:
// - github.com/arturablyazov5-glitch/russian-brand-logos
// - github.com/VKCOM/icons
// - Wikimedia Commons (Dzen, DTF, Ivi)
// - Iconify (logos, thesvg-color, Yandex gravity-ui) & simple-icons v16.39.0
// Static SVG files live in /public/assets/social-icons/

export interface SocialAssetRecord {
  slug: string;
  title: string;
  file: string;
  isMono: boolean;
  hasDarkVariant: boolean;
  category: "social" | "ru";
  sourceLabel: string;
  tags: string;
}

export const SOCIAL_ASSETS: SocialAssetRecord[] = [
  {
    "slug": "telegram-color",
    "title": "Telegram",
    "file": "telegram-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "телеграм тг мессенджер messenger social"
  },
  {
    "slug": "instagram-color",
    "title": "Instagram",
    "file": "instagram-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (SVG)",
    "tags": "инстаграм инста reels соцсеть social"
  },
  {
    "slug": "youtube-color",
    "title": "YouTube",
    "file": "youtube-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "ютуб видео shorts video social"
  },
  {
    "slug": "tiktok-color",
    "title": "TikTok",
    "file": "tiktok-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "тикток видео reels video social"
  },
  {
    "slug": "whatsapp-color",
    "title": "WhatsApp",
    "file": "whatsapp-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "ватсап мессенджер messenger social"
  },
  {
    "slug": "x-official",
    "title": "X (Twitter)",
    "file": "x-official.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (SVG)",
    "tags": "твиттер икс twitter x social"
  },
  {
    "slug": "twitter-classic",
    "title": "Twitter (Classic)",
    "file": "twitter-classic.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "твиттер twitter social"
  },
  {
    "slug": "facebook-color",
    "title": "Facebook",
    "file": "facebook-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "фейсбук соцсеть social meta"
  },
  {
    "slug": "messenger-color",
    "title": "Messenger",
    "file": "messenger-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "мессенджер facebook meta chat"
  },
  {
    "slug": "linkedin-color",
    "title": "LinkedIn",
    "file": "linkedin-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "линкедин работа карьера social"
  },
  {
    "slug": "discord-color",
    "title": "Discord",
    "file": "discord-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "дискорд чат комьюнити chat gaming"
  },
  {
    "slug": "twitch-color",
    "title": "Twitch",
    "file": "twitch-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "твич стримы stream video gaming"
  },
  {
    "slug": "reddit-color",
    "title": "Reddit",
    "file": "reddit-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "реддит форум комьюнити forum"
  },
  {
    "slug": "snapchat-color",
    "title": "Snapchat",
    "file": "snapchat-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (SVG)",
    "tags": "снапчат соцсеть social"
  },
  {
    "slug": "pinterest-color",
    "title": "Pinterest",
    "file": "pinterest-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "пинтерест референсы дизайн social"
  },
  {
    "slug": "bluesky-color",
    "title": "Bluesky",
    "file": "bluesky-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (SVG)",
    "tags": "блюскай соцсеть social"
  },
  {
    "slug": "mastodon-color",
    "title": "Mastodon",
    "file": "mastodon-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (SVG)",
    "tags": "мастодон fediverse social"
  },
  {
    "slug": "slack-color",
    "title": "Slack",
    "file": "slack-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "слак чат работа messenger"
  },
  {
    "slug": "spotify-color",
    "title": "Spotify",
    "file": "spotify-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "спотифай музыка подкасты music"
  },
  {
    "slug": "vimeo-color",
    "title": "Vimeo",
    "file": "vimeo-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "вимео видео video"
  },
  {
    "slug": "dribbble-color",
    "title": "Dribbble",
    "file": "dribbble-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "дриббл дизайн портфолио design"
  },
  {
    "slug": "behance-color",
    "title": "Behance",
    "file": "behance-color.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "биханс дизайн портфолио adobe"
  },
  {
    "slug": "patreon-color",
    "title": "Patreon",
    "file": "patreon-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "патреон донаты подписки creator"
  },
  {
    "slug": "producthunt-color",
    "title": "Product Hunt",
    "file": "producthunt-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "продакт хант стартапы launch"
  },
  {
    "slug": "googlemeet-color",
    "title": "Google Meet",
    "file": "googlemeet-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "гугл мит звонки video call"
  },
  {
    "slug": "zoom-color",
    "title": "Zoom",
    "file": "zoom-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "зум звонки видеосвязь call"
  },
  {
    "slug": "teams-color",
    "title": "Microsoft Teams",
    "file": "teams-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "тимс чат звонки microsoft"
  },
  {
    "slug": "skype-color",
    "title": "Skype",
    "file": "skype-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "скайп звонки мессенджер"
  },
  {
    "slug": "signal-color",
    "title": "Signal",
    "file": "signal-color.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "сигнал мессенджер приватность"
  },
  {
    "slug": "ru-vk",
    "title": "ВКонтакте (VK)",
    "file": "ru-vk.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "вк вконтакте соцсеть россия vk social"
  },
  {
    "slug": "ru-vkvideo",
    "title": "VK Видео",
    "file": "ru-vkvideo.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "вк видео соцсеть россия vk video"
  },
  {
    "slug": "ru-vkclips",
    "title": "VK Клипы",
    "file": "ru-vkclips.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "VKCOM/icons (SVG)",
    "tags": "вк клипы короткие видео reels shorts vk"
  },
  {
    "slug": "ru-vkmusic",
    "title": "VK Музыка",
    "file": "ru-vkmusic.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "VKCOM/icons (SVG)",
    "tags": "вк музыка аудио vk music"
  },
  {
    "slug": "ru-vkcalls",
    "title": "VK Звонки",
    "file": "ru-vkcalls.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "VKCOM/icons (SVG)",
    "tags": "вк звонки видеосвязь vk calls"
  },
  {
    "slug": "ru-vkplay",
    "title": "VK Play",
    "file": "ru-vkplay.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "вк плей стримы игры gaming stream"
  },
  {
    "slug": "ru-odnoklassniki",
    "title": "Одноклассники (OK)",
    "file": "ru-odnoklassniki.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "ок одноклассники соцсеть россия ok.ru"
  },
  {
    "slug": "ru-dzen",
    "title": "Дзен (Dzen)",
    "file": "ru-dzen.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "дзен яндекс блоги статьи видео dzen zen"
  },
  {
    "slug": "ru-rutube",
    "title": "RUTUBE",
    "file": "ru-rutube.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "рутуб видео хостинг россия rutube"
  },
  {
    "slug": "ru-max",
    "title": "MAX (Мессенджер)",
    "file": "ru-max.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "макс мессенджер соцсеть вк россия max"
  },
  {
    "slug": "ru-boosty",
    "title": "Boosty",
    "file": "ru-boosty.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "бусти донаты подписки блогеры boosty"
  },
  {
    "slug": "ru-donationalerts",
    "title": "DonationAlerts",
    "file": "ru-donationalerts.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "донаты стримы donationalerts"
  },
  {
    "slug": "ru-dtf",
    "title": "DTF",
    "file": "ru-dtf.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "дтф игры кино комьюнити статьи dtf"
  },
  {
    "slug": "ru-yandex-messenger",
    "title": "Яндекс Мессенджер",
    "file": "ru-yandex-messenger.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "Yandex Gravity UI (SVG)",
    "tags": "яндекс мессенджер чат yandex"
  },
  {
    "slug": "ru-yandex-music",
    "title": "Яндекс Музыка",
    "file": "ru-yandex-music.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс музыка подкасты yandex music"
  },
  {
    "slug": "ru-kinopoisk",
    "title": "Кинопоиск",
    "file": "ru-kinopoisk.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "кинопоиск кино сериалы яндекс kinopoisk"
  },
  {
    "slug": "ru-ivi",
    "title": "Иви (Ivi)",
    "file": "ru-ivi.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "иви кинотеатр видео кино ivi"
  },
  {
    "slug": "ru-okko",
    "title": "Okko",
    "file": "ru-okko.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "окко кинотеатр видео okko"
  },
  {
    "slug": "ru-wink",
    "title": "Wink",
    "file": "ru-wink.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "винк кинотеатр ростелеком wink"
  },
  {
    "slug": "ru-kion",
    "title": "KION",
    "file": "ru-kion.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "кион мтс кинотеатр kion"
  },
  {
    "slug": "ru-rustore",
    "title": "RuStore",
    "file": "ru-rustore.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "рустор магазин приложений android rustore"
  },
  {
    "slug": "ru-mailru",
    "title": "Mail.ru",
    "file": "ru-mailru.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "мейл ру почта портал mail.ru"
  },
  {
    "slug": "ru-rbk",
    "title": "РБК",
    "file": "ru-rbk.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "рбк новости медиа бизнес rbc"
  },
  {
    "slug": "ru-alice",
    "title": "Алиса AI (Яндекс)",
    "file": "ru-alice.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "алиса яндекс ии нейросеть yandexgpt alice ai"
  },
  {
    "slug": "ru-gigachat",
    "title": "GigaChat (Сбер)",
    "file": "ru-gigachat.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "гигачат сбер ии нейросеть llm gigachat ai"
  },
  {
    "slug": "ru-marusia",
    "title": "Маруся (VK)",
    "file": "ru-marusia.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "маруся вк ассистент ии marusia ai"
  },
  {
    "slug": "ru-yandex-aistudio",
    "title": "Yandex AI Studio",
    "file": "ru-yandex-aistudio.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "Yandex Gravity UI (SVG)",
    "tags": "яндекс ии студия yandexgpt ai"
  },
  {
    "slug": "ru-yandex",
    "title": "Яндекс",
    "file": "ru-yandex.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс поиск экосистема yandex"
  },
  {
    "slug": "ru-yandex-id",
    "title": "Яндекс ID",
    "file": "ru-yandex-id.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "Yandex Gravity UI (SVG)",
    "tags": "яндекс айди вход авторизация yandex id"
  },
  {
    "slug": "ru-yandex-cloud",
    "title": "Yandex Cloud",
    "file": "ru-yandex-cloud.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс облако cloud server"
  },
  {
    "slug": "ru-2gis",
    "title": "2ГИС",
    "file": "ru-2gis.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "2гис карты навигация отзывы 2gis"
  },
  {
    "slug": "ru-gosuslugi",
    "title": "Госуслуги",
    "file": "ru-gosuslugi.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "госуслуги сервисы россия gosuslugi"
  },
  {
    "slug": "ru-avito",
    "title": "Авито",
    "file": "ru-avito.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "авито объявления маркетплейс avito"
  },
  {
    "slug": "ru-ozon",
    "title": "Ozon",
    "file": "ru-ozon.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "озон маркетплейс покупки ozon"
  },
  {
    "slug": "ru-wildberries",
    "title": "Wildberries",
    "file": "ru-wildberries.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "вайлдберриз вб маркетплейс wb wildberries"
  },
  {
    "slug": "ru-yandex-market",
    "title": "Яндекс Маркет",
    "file": "ru-yandex-market.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс маркет покупки yandex market"
  },
  {
    "slug": "ru-megamarket",
    "title": "Мегамаркет",
    "file": "ru-megamarket.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "мегамаркет сбер покупки megamarket"
  },
  {
    "slug": "ru-autoru",
    "title": "Авто.ру",
    "file": "ru-autoru.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "авто ру машины объявления auto.ru"
  },
  {
    "slug": "ru-cian",
    "title": "Циан",
    "file": "ru-cian.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "циан недвижимость квартиры cian"
  },
  {
    "slug": "ru-sber",
    "title": "Сбер",
    "file": "ru-sber.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "сбер сбербанк банк финансы sber"
  },
  {
    "slug": "ru-tbank",
    "title": "Т-Банк",
    "file": "ru-tbank.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "т-банк тинькофф банк финансы tbank tinkoff"
  },
  {
    "slug": "ru-alfa",
    "title": "Альфа-Банк",
    "file": "ru-alfa.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "альфа банк финансы alfa"
  },
  {
    "slug": "ru-vtb",
    "title": "ВТБ",
    "file": "ru-vtb.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "втб банк финансы vtb"
  },
  {
    "slug": "ru-tochka",
    "title": "Точка Банк",
    "file": "ru-tochka.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "точка банк бизнес финансы tochka"
  },
  {
    "slug": "ru-ozonbank",
    "title": "Ozon Банк",
    "file": "ru-ozonbank.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "озон банк финансы ozon bank"
  },
  {
    "slug": "ru-mts",
    "title": "МТС",
    "file": "ru-mts.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "мтс связь экосистема mts"
  },
  {
    "slug": "ru-beeline",
    "title": "Билайн",
    "file": "ru-beeline.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "билайн связь телеком beeline"
  },
  {
    "slug": "ru-megafon",
    "title": "МегаФон",
    "file": "ru-megafon.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "мегафон связь телеком megafon"
  },
  {
    "slug": "ru-yota",
    "title": "Yota",
    "file": "ru-yota.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "йота связь телеком yota"
  },
  {
    "slug": "ru-mir",
    "title": "МИР",
    "file": "ru-mir.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "мир платёжная система оплата карты mir"
  },
  {
    "slug": "ru-sbp",
    "title": "СБП",
    "file": "ru-sbp.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "сбп быстрые платежи оплата sbp"
  },
  {
    "slug": "ru-yumoney",
    "title": "ЮMoney",
    "file": "ru-yumoney.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "юмани кошелёк оплата yoomoney"
  },
  {
    "slug": "ru-yukassa",
    "title": "ЮKassa",
    "file": "ru-yukassa.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "юкасса эквайринг оплата yookassa"
  },
  {
    "slug": "ru-digitalruble",
    "title": "Цифровой рубль",
    "file": "ru-digitalruble.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "цифровой рубль цб финансы ruble"
  },
  {
    "slug": "ru-skillbox",
    "title": "Skillbox",
    "file": "ru-skillbox.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "скиллбокс обучение курсы edtech"
  },
  {
    "slug": "ru-yandexpracticum",
    "title": "Яндекс Практикум",
    "file": "ru-yandexpracticum.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс практикум обучение курсы edtech"
  },
  {
    "slug": "ru-litres",
    "title": "Литрес",
    "file": "ru-litres.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "литрес книги аудиокниги litres"
  },
  {
    "slug": "ru-tilda",
    "title": "Tilda",
    "file": "ru-tilda.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "тильда сайты конструктор дизайн tilda"
  },
  {
    "slug": "ru-bitrix24",
    "title": "Битрикс24",
    "file": "ru-bitrix24.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "битрикс24 срм бизнес bitrix24"
  },
  {
    "slug": "ru-1c",
    "title": "1С",
    "file": "ru-1c.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "1с учёт бизнес разработка 1c"
  },
  {
    "slug": "ru-moysklad",
    "title": "МойСклад",
    "file": "ru-moysklad.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "мойсклад срм торговля moysklad"
  },
  {
    "slug": "ru-artlebedev",
    "title": "Студия Лебедева",
    "file": "ru-artlebedev.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "артемий лебедев дизайн студия artlebedev"
  },
  {
    "slug": "ru-sdek",
    "title": "СДЭК",
    "file": "ru-sdek.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "сдэк доставка логистика cdek sdek"
  },
  {
    "slug": "ru-russianpost",
    "title": "Почта России",
    "file": "ru-russianpost.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "почта россии доставка russianpost"
  },
  {
    "slug": "ru-yandextaxi",
    "title": "Яндекс Go / Такси",
    "file": "ru-yandextaxi.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс такси гоу yandex go taxi"
  },
  {
    "slug": "ru-aviasales",
    "title": "Авиасейлс",
    "file": "ru-aviasales.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "авиасейлс билеты путешествия aviasales"
  },
  {
    "slug": "ru-kaspersky",
    "title": "Касперский",
    "file": "ru-kaspersky.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "касперский безопасность антивирус kaspersky"
  },
  {
    "slug": "ru-dns",
    "title": "DNS",
    "file": "ru-dns.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "днс электроника железо dns"
  },
  {
    "slug": "ru-vkusvill",
    "title": "ВкусВилл",
    "file": "ru-vkusvill.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "вкусвилл продукты доставка vkusvill"
  },
  {
    "slug": "ru-goldenapple",
    "title": "Золотое Яблоко",
    "file": "ru-goldenapple.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "золотое яблоко ритейл goldenapple"
  },
  {
    "slug": "ru-dodopizza",
    "title": "Додо Пицца",
    "file": "ru-dodopizza.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "додо пицца еда доставка dodo"
  },
  {
    "slug": "ru-yandexfood",
    "title": "Яндекс Еда",
    "file": "ru-yandexfood.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс еда доставка yandex food"
  },
  {
    "slug": "ru-yandexlavka",
    "title": "Яндекс Лавка",
    "file": "ru-yandexlavka.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс лавка доставка yandex lavka"
  },
  {
    "slug": "ru-tnt",
    "title": "ТНТ",
    "file": "ru-tnt.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "тнт тв шоу медиа tnt"
  },
  {
    "slug": "ru-sts",
    "title": "СТС",
    "file": "ru-sts.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "стс тв шоу медиа sts"
  },
  {
    "slug": "ru-2x2",
    "title": "2×2",
    "file": "ru-2x2.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "2х2 тв анимация медиа 2x2"
  },
  {
    "slug": "ru-soyuzmultfilm",
    "title": "Союзмультфильм",
    "file": "ru-soyuzmultfilm.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "союзмультфильм анимация кино"
  },
  {
    "slug": "cn-wechat",
    "title": "WeChat (微信)",
    "file": "cn-wechat.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (SVG)",
    "tags": "вичат китай мессенджер wechat china asia social"
  },
  {
    "slug": "cn-douyin",
    "title": "Douyin (抖音)",
    "file": "cn-douyin.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "доуинь китай видео douyin china asia social"
  },
  {
    "slug": "cn-bilibili",
    "title": "Bilibili (哔哩哔哩)",
    "file": "cn-bilibili.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "билибили китай видео bilibili china asia social"
  },
  {
    "slug": "cn-xiaohongshu",
    "title": "Xiaohongshu / RedNote",
    "file": "cn-xiaohongshu.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "редноут сяохуншу китай соцсеть rednote xiaohongshu china asia"
  },
  {
    "slug": "cn-weibo",
    "title": "Sina Weibo (微博)",
    "file": "cn-weibo.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "вейбо китай соцсеть weibo china asia"
  },
  {
    "slug": "cn-qq",
    "title": "Tencent QQ",
    "file": "cn-qq.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "кьюкью тенсент китай мессенджер qq tencent china asia"
  },
  {
    "slug": "cn-alipay",
    "title": "Alipay (支付宝)",
    "file": "cn-alipay.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "алипей китай оплата alipay china asia"
  },
  {
    "slug": "asia-line",
    "title": "LINE",
    "file": "asia-line.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "FontAwesome Brands (SVG)",
    "tags": "лайн япония азия мессенджер line japan asia"
  },
  {
    "slug": "asia-kakaotalk",
    "title": "KakaoTalk",
    "file": "asia-kakaotalk.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "какаоток корея азия мессенджер kakaotalk korea asia"
  },
  {
    "slug": "asia-zalo",
    "title": "Zalo",
    "file": "asia-zalo.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "зало вьетнам азия мессенджер zalo asia"
  },
  {
    "slug": "asia-naver",
    "title": "Naver",
    "file": "asia-naver.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "навер корея азия naver korea asia"
  },
  {
    "slug": "asia-niconico",
    "title": "Niconico",
    "file": "asia-niconico.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "никонико япония видео niconico japan asia"
  },
  {
    "slug": "eu-proton",
    "title": "Proton Mail / Proton",
    "file": "eu-proton.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "протон европа швейцария приватность почта proton europe"
  },
  {
    "slug": "eu-threema",
    "title": "Threema",
    "file": "eu-threema.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "трима швейцария европа мессенджер threema europe"
  },
  {
    "slug": "eu-wire",
    "title": "Wire Messenger",
    "file": "eu-wire.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "вайр европа швейцария мессенджер wire europe"
  },
  {
    "slug": "eu-viber",
    "title": "Viber (Rakuten)",
    "file": "eu-viber.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "вайбер мессенджер европа viber europe"
  },
  {
    "slug": "eu-element",
    "title": "Element (Matrix)",
    "file": "eu-element.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "элемент матрикс европа мессенджер element matrix europe"
  },
  {
    "slug": "eu-xing",
    "title": "XING",
    "file": "eu-xing.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "ксинг германия европа соцсеть карьера xing europe"
  },
  {
    "slug": "eu-dailymotion",
    "title": "Dailymotion",
    "file": "eu-dailymotion.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "дейлимоушн франция европа видео dailymotion europe"
  },
  {
    "slug": "eu-deezer",
    "title": "Deezer",
    "file": "eu-deezer.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "дизер франция европа музыка deezer europe"
  },
  {
    "slug": "eu-bereal",
    "title": "BeReal",
    "file": "eu-bereal.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "бирил франция европа соцсеть bereal europe"
  },
  {
    "slug": "us-imessage",
    "title": "Apple Messages / iMessage",
    "file": "us-imessage.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "аймесседж эппл сша мессенджер imessage apple messages us"
  },
  {
    "slug": "us-googlechat",
    "title": "Google Chat",
    "file": "us-googlechat.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "гугл чат сша мессенджер google chat us"
  },
  {
    "slug": "us-webex",
    "title": "Cisco Webex",
    "file": "us-webex.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "вебекс сиско сша звонки webex cisco us"
  },
  {
    "slug": "us-substack",
    "title": "Substack",
    "file": "us-substack.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "сабстек сша рассылки блоги substack us"
  },
  {
    "slug": "us-intercom",
    "title": "Intercom",
    "file": "us-intercom.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "интерком сша чат саппорт intercom us"
  },
  {
    "slug": "us-session",
    "title": "Session Messenger",
    "file": "us-session.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "simple-icons (SVG)",
    "tags": "сешн приватный мессенджер session"
  },
  {
    "slug": "cn-kuaishou",
    "title": "Kuaishou (快手)",
    "file": "cn-kuaishou.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "куайшоу китай видео reels kuaishou china asia social"
  },
  {
    "slug": "cn-zhihu",
    "title": "Zhihu (知乎)",
    "file": "cn-zhihu.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "чжиху китай вопросы форум zhihu china asia social"
  },
  {
    "slug": "cn-douban",
    "title": "Douban (豆瓣)",
    "file": "cn-douban.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "доубань китай кино книги соцсеть douban china asia social"
  },
  {
    "slug": "cn-baidu",
    "title": "Baidu (百度)",
    "file": "cn-baidu.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "байду китай поиск соцсеть baidu china asia"
  },
  {
    "slug": "cn-taobao",
    "title": "Taobao (淘宝)",
    "file": "cn-taobao.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "таобао китай маркетплейс alibaba taobao china asia"
  },
  {
    "slug": "cn-alibaba",
    "title": "Alibaba (阿里巴巴)",
    "file": "cn-alibaba.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "алибаба китай бизнес alibaba china asia"
  },
  {
    "slug": "cn-aliexpress",
    "title": "AliExpress",
    "file": "cn-aliexpress.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "алиэкспресс китай маркетплейс aliexpress china asia"
  },
  {
    "slug": "cn-meituan",
    "title": "Meituan (美团)",
    "file": "cn-meituan.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "мейтуань китай суперприложение meituan china asia"
  },
  {
    "slug": "cn-netease-music",
    "title": "NetEase Cloud Music (网易云音乐)",
    "file": "cn-netease-music.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "нетиз музыка китай netease china asia"
  },
  {
    "slug": "cn-bytedance",
    "title": "ByteDance (字节跳动)",
    "file": "cn-bytedance.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "байтденс китай tiktok douyin bytedance china asia"
  },
  {
    "slug": "cn-tencent",
    "title": "Tencent (腾讯)",
    "file": "cn-tencent.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "тенсент китай wechat qq tencent china asia"
  },
  {
    "slug": "cn-xiaomi",
    "title": "Xiaomi (小米)",
    "file": "cn-xiaomi.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "сяоми китай смартфоны xiaomi china asia"
  },
  {
    "slug": "cn-huawei",
    "title": "Huawei (华为)",
    "file": "cn-huawei.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "хуавей китай harmonyos huawei china asia"
  },
  {
    "slug": "cn-dji",
    "title": "DJI (大疆)",
    "file": "cn-dji.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "диджейай китай дроны камеры dji china asia"
  },
  {
    "slug": "cn-oppo",
    "title": "OPPO",
    "file": "cn-oppo.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "оппо китай смартфоны oppo china asia"
  },
  {
    "slug": "cn-vivo",
    "title": "vivo",
    "file": "cn-vivo.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "виво китай смартфоны vivo china asia"
  },
  {
    "slug": "cn-oneplus",
    "title": "OnePlus",
    "file": "cn-oneplus.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "ванплас китай смартфоны oneplus china asia"
  },
  {
    "slug": "cn-honor",
    "title": "HONOR",
    "file": "cn-honor.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "хонор китай смартфоны honor china asia"
  },
  {
    "slug": "asia-kakao",
    "title": "Kakao (카카오)",
    "file": "asia-kakao.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "какао корея экосистема kakao korea asia"
  },
  {
    "slug": "asia-pixiv",
    "title": "Pixiv",
    "file": "asia-pixiv.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "пиксив япония арт соцсеть pixiv japan asia"
  },
  {
    "slug": "asia-rakuten",
    "title": "Rakuten",
    "file": "asia-rakuten.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "ракутен япония viber rakuten japan asia"
  },
  {
    "slug": "asia-shopee",
    "title": "Shopee",
    "file": "asia-shopee.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "шопи сингапур азия маркетплейс shopee asia"
  },
  {
    "slug": "asia-grab",
    "title": "Grab",
    "file": "asia-grab.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "грэб сингaпур суперприложение grab asia"
  },
  {
    "slug": "asia-gojek",
    "title": "Gojek",
    "file": "asia-gojek.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "годжек индонезия суперприложение gojek asia"
  },
  {
    "slug": "asia-paytm",
    "title": "Paytm",
    "file": "asia-paytm.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "пейтм индия финтех paytm india asia"
  },
  {
    "slug": "asia-jio",
    "title": "Jio",
    "file": "asia-jio.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "джио индия телеком jio india asia"
  },
  {
    "slug": "eu-proton-mail",
    "title": "Proton Mail",
    "file": "eu-proton-mail.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "протон мейл швейцария европа почта приватность proton europe"
  },
  {
    "slug": "eu-proton-vpn",
    "title": "Proton VPN",
    "file": "eu-proton-vpn.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "протон впн швейцария европа vpn proton europe"
  },
  {
    "slug": "eu-proton-drive",
    "title": "Proton Drive",
    "file": "eu-proton-drive.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "протон драйв швейцария европа облако proton europe"
  },
  {
    "slug": "eu-proton-calendar",
    "title": "Proton Calendar",
    "file": "eu-proton-calendar.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "протон календарь швейцария европа proton europe"
  },
  {
    "slug": "eu-tuta",
    "title": "Tuta (Tutanota)",
    "file": "eu-tuta.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "тута германия европа приватная почта tuta tutanota europe"
  },
  {
    "slug": "eu-deepl",
    "title": "DeepL",
    "file": "eu-deepl.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "дипл германия европа переводчик ai deepl europe"
  },
  {
    "slug": "eu-vivaldi",
    "title": "Vivaldi Browser",
    "file": "eu-vivaldi.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "вивальди норвегия европа браузер vivaldi europe"
  },
  {
    "slug": "eu-opera",
    "title": "Opera",
    "file": "eu-opera.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "опера норвегия европа браузер opera europe"
  },
  {
    "slug": "eu-opera-gx",
    "title": "Opera GX",
    "file": "eu-opera-gx.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "опера гейминг европа браузер opera gx europe"
  },
  {
    "slug": "eu-ecosia",
    "title": "Ecosia",
    "file": "eu-ecosia.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "экосия германия европа поиск ecosia europe"
  },
  {
    "slug": "eu-qwant",
    "title": "Qwant",
    "file": "eu-qwant.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "квант франция европа поиск приватность qwant europe"
  },
  {
    "slug": "eu-startpage",
    "title": "Startpage",
    "file": "eu-startpage.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "стартпейдж нидерланды европа поиск приватность startpage europe"
  },
  {
    "slug": "eu-nextcloud",
    "title": "Nextcloud",
    "file": "eu-nextcloud.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "некстклауд германия европа облако чат nextcloud europe"
  },
  {
    "slug": "eu-owncloud",
    "title": "ownCloud",
    "file": "eu-owncloud.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "оунклауд германия европа облако owncloud europe"
  },
  {
    "slug": "eu-matrix",
    "title": "Matrix Protocol",
    "file": "eu-matrix.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "матрикс великобритания европа мессенджер протокол matrix europe"
  },
  {
    "slug": "eu-peertube",
    "title": "PeerTube",
    "file": "eu-peertube.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "пиртуб франция европа видео fediverse peertube europe"
  },
  {
    "slug": "eu-pixelfed",
    "title": "Pixelfed",
    "file": "eu-pixelfed.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "пиксельфед фото соцсеть fediverse pixelfed europe"
  },
  {
    "slug": "eu-lemmy",
    "title": "Lemmy",
    "file": "eu-lemmy.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "лемми форум fediverse reddit alt lemmy"
  },
  {
    "slug": "eu-misskey",
    "title": "Misskey",
    "file": "eu-misskey.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "мисски япония fediverse соцсеть misskey"
  },
  {
    "slug": "eu-revolut",
    "title": "Revolut",
    "file": "eu-revolut.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "револют британия европа финтех банк revolut europe"
  },
  {
    "slug": "eu-wise",
    "title": "Wise (TransferWise)",
    "file": "eu-wise.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "вайз британия эстония европа переводы wise europe"
  },
  {
    "slug": "eu-klarna",
    "title": "Klarna",
    "file": "eu-klarna.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кларна швеция европа финтех klarna europe"
  },
  {
    "slug": "eu-monzo",
    "title": "Monzo",
    "file": "eu-monzo.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "монзо британия европа банк monzo europe"
  },
  {
    "slug": "eu-n26",
    "title": "N26",
    "file": "eu-n26.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "н26 германия европа банк n26 europe"
  },
  {
    "slug": "eu-adyen",
    "title": "Adyen",
    "file": "eu-adyen.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "адьен нидерланды европа платежи adyen europe"
  },
  {
    "slug": "eu-soundcloud",
    "title": "SoundCloud",
    "file": "eu-soundcloud.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "саундклауд берлин германия европа музыка soundcloud europe"
  },
  {
    "slug": "eu-jitsi",
    "title": "Jitsi Meet",
    "file": "eu-jitsi.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "джитси видеозвонки опенсорс европа jitsi europe"
  },
  {
    "slug": "us-threads-color",
    "title": "Threads (Meta)",
    "file": "us-threads-color.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "тредс мета сша соцсеть threads meta us"
  },
  {
    "slug": "us-kick",
    "title": "Kick Streaming",
    "file": "us-kick.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кик стримы видео kick stream us"
  },
  {
    "slug": "us-rumble",
    "title": "Rumble",
    "file": "us-rumble.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "рамбл видео хостинг сша rumble us"
  },
  {
    "slug": "us-quora",
    "title": "Quora",
    "file": "us-quora.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "квора сша вопросы ответы форум quora us"
  },
  {
    "slug": "us-tumblr",
    "title": "Tumblr",
    "file": "us-tumblr.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "тамблер сша блоги соцсеть tumblr us"
  },
  {
    "slug": "us-medium",
    "title": "Medium",
    "file": "us-medium.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "медиум сша статьи блоги medium us"
  },
  {
    "slug": "us-ghost",
    "title": "Ghost Publishing",
    "file": "us-ghost.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "гост рассылки блоги cms ghost"
  },
  {
    "slug": "us-imgur",
    "title": "Imgur",
    "file": "us-imgur.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "имгур сша мемы картинки imgur us"
  },
  {
    "slug": "us-9gag",
    "title": "9GAG",
    "file": "us-9gag.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "9гаг мемы соцсеть 9gag"
  },
  {
    "slug": "us-bandcamp",
    "title": "Bandcamp",
    "file": "us-bandcamp.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "бэндкэмп сша музыка bandcamp us"
  },
  {
    "slug": "us-mixcloud",
    "title": "Mixcloud",
    "file": "us-mixcloud.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "миксклауд радио диджеи музыка mixcloud"
  },
  {
    "slug": "us-clubhouse",
    "title": "Clubhouse",
    "file": "us-clubhouse.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "клабхаус сша аудио соцсеть clubhouse us"
  },
  {
    "slug": "us-nextdoor",
    "title": "Nextdoor",
    "file": "us-nextdoor.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "некстдор сша соседи соцсеть nextdoor us"
  },
  {
    "slug": "us-yelp",
    "title": "Yelp",
    "file": "us-yelp.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "йелп сша отзывы рестораны yelp us"
  },
  {
    "slug": "us-goodreads",
    "title": "Goodreads",
    "file": "us-goodreads.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "гудридс сша книги соцсеть goodreads us"
  },
  {
    "slug": "us-letterboxd",
    "title": "Letterboxd",
    "file": "us-letterboxd.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "леттербоксд кино соцсеть отзывы letterboxd"
  },
  {
    "slug": "us-strava",
    "title": "Strava",
    "file": "us-strava.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "страва сша бег спорт соцсеть strava us"
  },
  {
    "slug": "us-meetup",
    "title": "Meetup",
    "file": "us-meetup.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "митап сша события комьюнити meetup us"
  },
  {
    "slug": "us-ycombinator",
    "title": "Y Combinator / HN",
    "file": "us-ycombinator.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "вай комбинатор хакер ньюз стартапы yc hacker news us"
  },
  {
    "slug": "us-devto",
    "title": "DEV Community",
    "file": "us-devto.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "дев ту программисты блоги dev.to us"
  },
  {
    "slug": "us-hashnode",
    "title": "Hashnode",
    "file": "us-hashnode.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "хэшнод разработчики блоги hashnode"
  },
  {
    "slug": "us-artstation",
    "title": "ArtStation",
    "file": "us-artstation.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "артстейшн 3d художники портфолио artstation"
  },
  {
    "slug": "us-deviantart",
    "title": "DeviantArt",
    "file": "us-deviantart.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "девиантарт арт комьюнити deviantart us"
  },
  {
    "slug": "us-flickr",
    "title": "Flickr",
    "file": "us-flickr.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "фликр фото хостинг flickr us"
  },
  {
    "slug": "us-500px",
    "title": "500px",
    "file": "us-500px.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "500пх фотография портфолио 500px"
  },
  {
    "slug": "us-unsplash",
    "title": "Unsplash",
    "file": "us-unsplash.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "ансплэш фото сток unsplash"
  },
  {
    "slug": "us-kofi",
    "title": "Ko-fi",
    "file": "us-kofi.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кофи донаты креаторы ko-fi"
  },
  {
    "slug": "us-buymeacoffee",
    "title": "Buy Me a Coffee",
    "file": "us-buymeacoffee.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "бай ми кофе донаты креаторы buymeacoffee us"
  },
  {
    "slug": "us-gumroad",
    "title": "Gumroad",
    "file": "us-gumroad.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "гамроуд продажи креаторы сша gumroad us"
  },
  {
    "slug": "us-kickstarter",
    "title": "Kickstarter",
    "file": "us-kickstarter.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кикстартер краудфандинг сша kickstarter us"
  },
  {
    "slug": "us-onlyfans",
    "title": "OnlyFans",
    "file": "us-onlyfans.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "онлифанс подписки креаторы onlyfans"
  },
  {
    "slug": "us-paypal",
    "title": "PayPal",
    "file": "us-paypal.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "пейпал сша платежи paypal us"
  },
  {
    "slug": "us-venmo",
    "title": "Venmo",
    "file": "us-venmo.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "венмо сша переводы venmo us"
  },
  {
    "slug": "us-cashapp",
    "title": "Cash App",
    "file": "us-cashapp.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кэш апп сша платежи block cashapp us"
  },
  {
    "slug": "us-loom",
    "title": "Loom",
    "file": "us-loom.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "лум сша запись экрана видео сообщения loom us"
  },
  {
    "slug": "us-mattermost",
    "title": "Mattermost",
    "file": "us-mattermost.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "маттермост сша командный чат мессенджер mattermost us"
  },
  {
    "slug": "us-zulip",
    "title": "Zulip",
    "file": "us-zulip.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "зулип сша командный чат опенсорс zulip us"
  },
  {
    "slug": "us-teamspeak",
    "title": "TeamSpeak",
    "file": "us-teamspeak.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "тимспик голосовой чат игры teamspeak"
  },
  {
    "slug": "us-keybase",
    "title": "Keybase",
    "file": "us-keybase.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кейбейс шифрованный мессенджер keybase us"
  },
  {
    "slug": "us-farcaster",
    "title": "Farcaster",
    "file": "us-farcaster.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "фаркастер сша web3 соцсеть farcaster us"
  },
  {
    "slug": "us-lens-protocol",
    "title": "Lens Protocol",
    "file": "us-lens-protocol.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "ленс протокол web3 соцсеть lens"
  },
  {
    "slug": "us-linktree",
    "title": "Linktree",
    "file": "us-linktree.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "линктри мультиссылка соцсети linktree"
  },
  {
    "slug": "us-carrd",
    "title": "Carrd",
    "file": "us-carrd.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "кард лендинг визитка carrd"
  },
  {
    "slug": "us-flipboard",
    "title": "Flipboard",
    "file": "us-flipboard.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "флипборд сша новости агрегатор flipboard us"
  },
  {
    "slug": "us-pocketcasts",
    "title": "Pocket Casts",
    "file": "us-pocketcasts.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "покет кастс подкасты pocketcasts"
  },
  {
    "slug": "us-feedly",
    "title": "Feedly",
    "file": "us-feedly.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "фидли rss новости feedly us"
  },
  {
    "slug": "us-disqus",
    "title": "Disqus",
    "file": "us-disqus.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "дискус комментарии соцсеть disqus us"
  },
  {
    "slug": "us-upwork",
    "title": "Upwork",
    "file": "us-upwork.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "апворк фриланс сша upwork us"
  },
  {
    "slug": "us-fiverr",
    "title": "Fiverr",
    "file": "us-fiverr.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "файвер фриланс fiverr"
  },
  {
    "slug": "us-indeed",
    "title": "Indeed",
    "file": "us-indeed.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "индид работа вакансии сша indeed us"
  },
  {
    "slug": "us-glassdoor",
    "title": "Glassdoor",
    "file": "us-glassdoor.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "глассдор отзывы компании работа сша glassdoor us"
  },
  {
    "slug": "us-fb-gaming",
    "title": "Facebook Gaming",
    "file": "us-fb-gaming.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "фейсбук гейминг стримы meta facebook us"
  },
  {
    "slug": "us-fb-live",
    "title": "Facebook Live",
    "file": "us-fb-live.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "фейсбук лайв эфиры стримы meta facebook us"
  },
  {
    "slug": "ru-habr-official",
    "title": "Хабр (Habr)",
    "file": "ru-habr-official.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "хабр it статьи комьюнити россия habr ru"
  },
  {
    "slug": "ru-livejournal",
    "title": "Живой Журнал (LJ)",
    "file": "ru-livejournal.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "thesvg (Iconify Official SVG)",
    "tags": "жж живой журнал блоги россия livejournal ru"
  },
  {
    "slug": "cn-lark-feishu",
    "title": "Lark / Feishu (飞书)",
    "file": "cn-lark-feishu.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "dashboard-icons (Official SVG)",
    "tags": "ларк фейшу байтденс китай мессенджер корпоративный lark feishu bytedance china asia"
  },
  {
    "slug": "eu-proton-pass",
    "title": "Proton Pass",
    "file": "eu-proton-pass.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "dashboard-icons (Official SVG)",
    "tags": "протон пасс швейцария европа пароли proton europe"
  },
  {
    "slug": "eu-proton-wallet",
    "title": "Proton Wallet",
    "file": "eu-proton-wallet.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "dashboard-icons (Official SVG)",
    "tags": "протон валлет швейцария европа крипто proton europe"
  },
  {
    "slug": "eu-proton-docs",
    "title": "Proton Docs",
    "file": "eu-proton-docs.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "dashboard-icons (Official SVG)",
    "tags": "протон докс швейцария европа документы proton europe"
  },
  {
    "slug": "eu-proton-meet",
    "title": "Proton Meet",
    "file": "eu-proton-meet.svg",
    "isMono": true,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "dashboard-icons (Official SVG)",
    "tags": "протон мит швейцария европа звонки proton europe"
  },
  {
    "slug": "eu-proton-lumo",
    "title": "Proton Lumo (AI)",
    "file": "eu-proton-lumo.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "social",
    "sourceLabel": "dashboard-icons (Official SVG)",
    "tags": "протон лумо швейцария европа приватный ии proton lumo ai europe"
  },
  {
    "slug": "ru-mailcloud",
    "title": "Облако Mail.ru",
    "file": "ru-mailcloud.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "облако мейл ру хранилище россия mail cloud"
  },
  {
    "slug": "ru-yandexdrive",
    "title": "Яндекс Драйв",
    "file": "ru-yandexdrive.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс драйв каршеринг россия yandex drive"
  },
  {
    "slug": "ru-yandexrealty",
    "title": "Яндекс Недвижимость",
    "file": "ru-yandexrealty.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "яндекс недвижимость россия yandex realty"
  },
  {
    "slug": "ru-sovcombank",
    "title": "Совкомбанк",
    "file": "ru-sovcombank.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "совкомбанк халва банк россия sovcombank"
  },
  {
    "slug": "ru-vkusnoitochka",
    "title": "Вкусно — и точка",
    "file": "ru-vkusnoitochka.svg",
    "isMono": false,
    "hasDarkVariant": false,
    "category": "ru",
    "sourceLabel": "russian-brand-logos (SVG)",
    "tags": "вкусно и точка фастфуд россия"
  }
];
