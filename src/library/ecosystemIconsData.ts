// Verified official OpenAI, Google, Apple (iOS/macOS), and Linux ecosystem SVGs
// Sources: homarr-labs/dashboard-icons, thesvg (Iconify), Iconify Logos, Devicon, Wikimedia Commons
// Static SVG files live in /public/assets/ecosystem-icons/

import type { IconVariantFile } from './modernAiIconsData';

export interface EcosystemAssetRecord {
  slug: string;
  title: string;
  ecosystem: 'openai' | 'google' | 'apple' | 'linux';
  category: 'agents' | 'ai' | 'social' | 'desktop' | 'brand';
  file: string;
  lightFile?: string;
  isMono: boolean;
  sourceLabel: string;
  tags: string;
  variants: IconVariantFile[];
}

export const ECOSYSTEM_ASSETS: EcosystemAssetRecord[] = [
  {
    "slug": "eco-chatgpt",
    "title": "ChatGPT",
    "ecosystem": "openai",
    "category": "ai",
    "file": "eco-chatgpt--color.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / thesvg (SVG)",
    "tags": "openai chatgpt gpt-4o o3 ai чатгпт openai ecosystem",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "eco-chatgpt--color.svg",
        "isMono": false
      },
      {
        "key": "mono",
        "label": "Моно",
        "file": "eco-chatgpt--mono.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-openai-suite",
    "title": "OpenAI (Official)",
    "ecosystem": "openai",
    "category": "ai",
    "file": "eco-openai-suite--light.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "openai gpt api platform ecosystem openai ecosystem",
    "variants": [
      {
        "key": "light",
        "label": "Для светлого",
        "file": "eco-openai-suite--light.svg",
        "isMono": true
      },
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "eco-openai-suite--dark.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-dalle-color",
    "title": "DALL·E (OpenAI)",
    "ecosystem": "openai",
    "category": "ai",
    "file": "eco-dalle-color--color.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "openai dall-e dalle image gen ai openai ecosystem",
    "variants": [
      {
        "key": "color",
        "label": "Цветная",
        "file": "eco-dalle-color--color.svg",
        "isMono": true
      },
      {
        "key": "dark",
        "label": "Тёмная",
        "file": "eco-dalle-color--dark.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-sora-official",
    "title": "Sora (OpenAI)",
    "ecosystem": "openai",
    "category": "ai",
    "file": "eco-sora-official--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "openai sora video generation ai сора openai ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Официальная",
        "file": "eco-sora-official--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-openai-gym",
    "title": "OpenAI Gym",
    "ecosystem": "openai",
    "category": "ai",
    "file": "eco-openai-gym--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "openai gym rl reinforcement learning openai ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Официальная",
        "file": "eco-openai-gym--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-gmail",
    "title": "Gmail",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-gmail--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Iconify Logos (SVG)",
    "tags": "google gmail mail email почта гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-gmail--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-gmail--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-drive",
    "title": "Google Drive",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-drive--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google drive cloud storage диск гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-drive--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-google-drive--alt.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-google-docs",
    "title": "Google Docs",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-docs--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google docs documents workspace доки гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-docs--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-sheets",
    "title": "Google Sheets",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-sheets--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google sheets spreadsheet tables таблицы гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-sheets--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-slides",
    "title": "Google Slides",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-slides--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google slides presentation презентации гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-slides--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-forms",
    "title": "Google Forms",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-forms--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google forms surveys формы опросы гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-forms--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-calendar",
    "title": "Google Calendar",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-calendar--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google calendar schedule календарь гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-calendar--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-google-calendar--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-maps",
    "title": "Google Maps",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-maps--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google maps navigation geo карты гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-maps--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-google-maps--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-photos",
    "title": "Google Photos",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-photos--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google photos gallery images фото гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-photos--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-translate",
    "title": "Google Translate",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-translate--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google translate language переводчик гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-translate--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-keep",
    "title": "Google Keep",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-keep--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google keep notes заметки гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-keep--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-contacts",
    "title": "Google Contacts",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-contacts--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google contacts addressbook контакты гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-contacts--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-tasks",
    "title": "Google Tasks",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-tasks--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google tasks todo задачи гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-tasks--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-play",
    "title": "Google Play",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-play--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google play store android apps маркет гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-play--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-google-play--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-play-games",
    "title": "Google Play Games",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-play-games--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google play games android gaming игры google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-play-games--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-play-books",
    "title": "Google Play Books",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-play-books--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google play books ebook книги google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-play-books--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-pay",
    "title": "Google Pay",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-pay--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google pay payment nfc оплата гугл пей google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-pay--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-google-pay--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-google-wallet",
    "title": "Google Wallet",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-wallet--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google wallet cards nfc кошелёк гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-wallet--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-news",
    "title": "Google News",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-google-news--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google news media новости гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-news--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-earth",
    "title": "Google Earth",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-earth--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google earth 3d globe planet земля гугл google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-earth--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-street-view",
    "title": "Google Street View",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-street-view--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google street view maps panorama google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-street-view--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-lens",
    "title": "Google Lens",
    "ecosystem": "google",
    "category": "ai",
    "file": "eco-google-lens--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google lens vision visual search ai камера google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-lens--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-assistant",
    "title": "Google Assistant",
    "ecosystem": "google",
    "category": "ai",
    "file": "eco-google-assistant--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google assistant voice ai ассистент google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-assistant--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-home",
    "title": "Google Home",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-home--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google home smart iot умный дом google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-home--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-one",
    "title": "Google One",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-one--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google one cloud subscription storage google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-one--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-messages",
    "title": "Google Messages",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-google-messages--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google messages sms rcs chat мессенджер google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-messages--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-voice",
    "title": "Google Voice",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-google-voice--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google voice calls phone звонки google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-voice--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-tv",
    "title": "Google TV",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-tv--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google tv streaming android tv google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-tv--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-fit",
    "title": "Google Fit",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-fit--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google fit health fitness спорт google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-fit--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-fi",
    "title": "Google Fi",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-fi--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google fi mobile telecom связь google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-fi--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-find",
    "title": "Google Find My Device",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-find--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google find my device android tracker google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-find--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-classroom",
    "title": "Google Classroom",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-classroom--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google classroom education school обучение google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-classroom--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-scholar",
    "title": "Google Scholar",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-scholar--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google scholar papers science research наука google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-scholar--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-fonts",
    "title": "Google Fonts",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-fonts--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google fonts typography design шрифты google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-fonts--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-sites",
    "title": "Google Sites",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-sites--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google sites web builder сайты google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-sites--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-shopping",
    "title": "Google Shopping",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-shopping--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google shopping ecommerce покупки google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-shopping--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-alerts",
    "title": "Google Alerts",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-alerts--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google alerts notifications monitoring google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-alerts--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-admin",
    "title": "Google Admin",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-admin--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google admin workspace console google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-admin--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-password-manager",
    "title": "Google Password Manager",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-password-manager--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google password manager security пароли google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-password-manager--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-authenticator",
    "title": "Google Authenticator",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-authenticator--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google authenticator 2fa totp security google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-authenticator--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-google-analytics",
    "title": "Google Analytics",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-analytics--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google analytics ga4 metrics аналитика google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-analytics--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-ads",
    "title": "Google Ads",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-ads--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "google ads marketing advertising реклама google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-ads--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-admob",
    "title": "Google AdMob",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-admob--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google admob mobile ads monetization google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-admob--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-adsense",
    "title": "Google AdSense",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-adsense--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "google adsense monetization web google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-adsense--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-tag-manager",
    "title": "Google Tag Manager",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-tag-manager--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google tag manager gtm analytics google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-tag-manager--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-search-console",
    "title": "Google Search Console",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-search-console--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google search console seo webmaster google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-search-console--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-cloud-run",
    "title": "Google Cloud Run",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-cloud-run--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "google cloud run gcp serverless containers google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-cloud-run--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-google-bigquery",
    "title": "Google BigQuery",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-bigquery--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google bigquery gcp sql analytics warehouse google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-bigquery--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-google-compute-engine",
    "title": "Google Compute Engine",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-compute-engine--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google compute engine gcp vm cloud google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-compute-engine--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-google-workspace",
    "title": "Google Workspace",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-google-workspace--wordmark.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "google workspace gsuite enterprise google ecosystem",
    "variants": [
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-google-workspace--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-google-deepmind",
    "title": "Google DeepMind",
    "ecosystem": "google",
    "category": "ai",
    "file": "eco-google-deepmind--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google deepmind ai gemini alphafold google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-deepmind--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-google-antigravity",
    "title": "Google Antigravity",
    "ecosystem": "google",
    "category": "agents",
    "file": "eco-google-antigravity--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google antigravity ai agent coding ide 2026 google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-antigravity--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-chrome-color",
    "title": "Google Chrome",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-chrome-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google chrome browser canary dev браузер хром google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Chrome",
        "file": "eco-chrome-color--default.svg",
        "isMono": false
      },
      {
        "key": "canary",
        "label": "Chrome Canary",
        "file": "eco-chrome-color--canary.svg",
        "isMono": false
      },
      {
        "key": "dev",
        "label": "Chrome Dev",
        "file": "eco-chrome-color--dev.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-chrome-devtools",
    "title": "Chrome DevTools",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-chrome-devtools--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google chrome devtools inspect debug google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-chrome-devtools--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-chrome-remote-desktop",
    "title": "Chrome Remote Desktop",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-chrome-remote-desktop--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google chrome remote desktop rdp google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-chrome-remote-desktop--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-chrome-web-store",
    "title": "Chrome Web Store",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-chrome-web-store--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "google chrome web store extensions google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-chrome-web-store--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-android-color",
    "title": "Android",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-android-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google android os mobile андроид google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Android",
        "file": "eco-android-color--default.svg",
        "isMono": false
      },
      {
        "key": "robot",
        "label": "Android Robot",
        "file": "eco-android-color--robot.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-android-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-android-auto",
    "title": "Android Auto",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-android-auto--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google android auto car navigation google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-android-auto--default.svg",
        "isMono": false
      },
      {
        "key": "dark",
        "label": "Тёмная",
        "file": "eco-android-auto--dark.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-android-studio-color",
    "title": "Android Studio",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-android-studio-color--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg / devicon (SVG)",
    "tags": "google android studio ide kotlin google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-android-studio-color--default.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-android-studio-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-wear-os",
    "title": "Wear OS (Google)",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-wear-os--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google wear os smartwatch часы google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-wear-os--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-youtube-studio",
    "title": "YouTube Studio",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-youtube-studio--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google youtube studio creator video ютуб студия google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-youtube-studio--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-youtube-music-color",
    "title": "YouTube Music",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-youtube-music-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google youtube music audio ютуб музыка google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-youtube-music-color--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-youtube-tv",
    "title": "YouTube TV",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-youtube-tv--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google youtube tv streaming google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-youtube-tv--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-youtube-kids",
    "title": "YouTube Kids",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-youtube-kids--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google youtube kids video google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-youtube-kids--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-youtube-shorts-color",
    "title": "YouTube Shorts",
    "ecosystem": "google",
    "category": "social",
    "file": "eco-youtube-shorts-color--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google youtube shorts reels vertical video шортс google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-youtube-shorts-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-waze",
    "title": "Waze (Google)",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-waze--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "google waze maps navigation traffic вейз google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-waze--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-flutter-color",
    "title": "Flutter (Google)",
    "ecosystem": "google",
    "category": "brand",
    "file": "eco-flutter-color--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "google flutter dart crossplatform mobile google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-flutter-color--default.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-tensorflow-color",
    "title": "TensorFlow (Google)",
    "ecosystem": "google",
    "category": "ai",
    "file": "eco-tensorflow-color--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google tensorflow ml ai deep learning google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-tensorflow-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-google-cast",
    "title": "Google Cast / Chromecast",
    "ecosystem": "google",
    "category": "desktop",
    "file": "eco-google-cast--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "google cast chromecast streaming tv google ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-google-cast--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-official",
    "title": "Apple",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-official--dark.svg",
    "lightFile": "eco-apple-official--light.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple iphone mac macos ios эппл apple ecosystem",
    "variants": [
      {
        "key": "dark",
        "label": "Белая (для тёмного)",
        "file": "eco-apple-official--dark.svg",
        "isMono": true
      },
      {
        "key": "light",
        "label": "Чёрная (для светлого)",
        "file": "eco-apple-official--light.svg",
        "isMono": true
      },
      {
        "key": "alt",
        "label": "Градиент",
        "file": "eco-apple-official--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-macos-color",
    "title": "macOS",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-macos-color--icon.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "apple macos finder desktop os макос apple ecosystem",
    "variants": [
      {
        "key": "icon",
        "label": "Finder Face",
        "file": "eco-macos-color--icon.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-macos-color--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-ios-color",
    "title": "iOS (Apple)",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-ios-color--default.svg",
    "isMono": true,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "apple ios iphone mobile os айос apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Wordmark",
        "file": "eco-ios-color--default.svg",
        "isMono": true
      },
      {
        "key": "alt",
        "label": "thesvg",
        "file": "eco-ios-color--alt.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-app-store",
    "title": "App Store",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-app-store--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple app store ios macos apps апп стор apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-app-store--default.svg",
        "isMono": true
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-app-store--alt.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-safari-color",
    "title": "Safari",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-safari-color--macos.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple safari browser macos ios сафари браузер apple ecosystem",
    "variants": [
      {
        "key": "macos",
        "label": "macOS",
        "file": "eco-safari-color--macos.svg",
        "isMono": false
      },
      {
        "key": "ios",
        "label": "iOS",
        "file": "eco-safari-color--ios.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-safari-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-icloud",
    "title": "iCloud",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-icloud--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple icloud cloud drive sync айклауд apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-icloud--default.svg",
        "isMono": true
      },
      {
        "key": "alt",
        "label": "thesvg",
        "file": "eco-icloud--alt.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-maps",
    "title": "Apple Maps",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-maps--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple maps navigation ios macos карты эппл apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-maps--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-apple-music-color",
    "title": "Apple Music",
    "ecosystem": "apple",
    "category": "social",
    "file": "eco-apple-music-color--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple music audio streaming музыка эппл apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-music-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-podcasts-color",
    "title": "Apple Podcasts",
    "ecosystem": "apple",
    "category": "social",
    "file": "eco-apple-podcasts-color--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple podcasts audio шоу подкасты apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-podcasts-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-tv-plus",
    "title": "Apple TV+",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-tv-plus--dark.svg",
    "lightFile": "eco-apple-tv-plus--light.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple tv plus streaming cinema кино apple ecosystem",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "eco-apple-tv-plus--dark.svg",
        "isMono": true,
        "isWordmark": true
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "eco-apple-tv-plus--light.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-apple-pay",
    "title": "Apple Pay",
    "ecosystem": "apple",
    "category": "brand",
    "file": "eco-apple-pay--default.svg",
    "isMono": true,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "apple pay wallet nfc оплата эппл пей apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Официальная",
        "file": "eco-apple-pay--default.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-apple-arcade",
    "title": "Apple Arcade",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-arcade--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "apple arcade games ios macos игры apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-arcade--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-news",
    "title": "Apple News",
    "ecosystem": "apple",
    "category": "social",
    "file": "eco-apple-news--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "apple news media ios новости apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-news--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-xcode-color",
    "title": "Xcode",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-xcode-color--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos / Devicon (SVG)",
    "tags": "apple xcode ide swift ios macos разработка apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-xcode-color--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Devicon",
        "file": "eco-xcode-color--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-swift-color",
    "title": "Swift (Apple)",
    "ecosystem": "apple",
    "category": "brand",
    "file": "eco-swift-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "apple swift programming language ios macos apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-swift-color--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-swift-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-homebrew",
    "title": "Homebrew (macOS/Linux)",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-homebrew--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "apple macos linux homebrew brew cli package manager apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-homebrew--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-airplay-audio",
    "title": "Apple AirPlay",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-airplay-audio--audio.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "apple airplay audio video cast streaming apple ecosystem",
    "variants": [
      {
        "key": "audio",
        "label": "AirPlay Audio",
        "file": "eco-airplay-audio--audio.svg",
        "isMono": true
      },
      {
        "key": "video",
        "label": "AirPlay Video",
        "file": "eco-airplay-audio--video.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-shazam",
    "title": "Shazam (Apple)",
    "ecosystem": "apple",
    "category": "social",
    "file": "eco-shazam--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "apple shazam music recognition шазам apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-shazam--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-beats",
    "title": "Beats by Dre (Apple)",
    "ecosystem": "apple",
    "category": "brand",
    "file": "eco-beats--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "apple beats audio headphones битс apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-beats--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-siri",
    "title": "Siri (Apple)",
    "ecosystem": "apple",
    "category": "ai",
    "file": "eco-siri--default.svg",
    "isMono": false,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple siri voice ai ios macos сири apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-siri--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-facetime",
    "title": "FaceTime (Apple)",
    "ecosystem": "apple",
    "category": "social",
    "file": "eco-facetime--macos.svg",
    "isMono": true,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple facetime video call ios macos фейстайм звонки apple ecosystem",
    "variants": [
      {
        "key": "macos",
        "label": "macOS",
        "file": "eco-facetime--macos.svg",
        "isMono": true
      },
      {
        "key": "ios",
        "label": "iOS",
        "file": "eco-facetime--ios.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-mail",
    "title": "Apple Mail",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-mail--default.svg",
    "isMono": true,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple mail email ios macos почта apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-mail--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-calendar",
    "title": "Apple Calendar",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-calendar--default.svg",
    "isMono": false,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple calendar ios macos календарь apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-calendar--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-apple-notes",
    "title": "Apple Notes",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-notes--default.svg",
    "isMono": false,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple notes ios macos заметки apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-notes--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-apple-wallet",
    "title": "Apple Wallet",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-wallet--default.svg",
    "isMono": false,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple wallet cards ios кошелёк apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-wallet--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-apple-freeform",
    "title": "Apple Freeform",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-freeform--default.svg",
    "isMono": false,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple freeform whiteboard canvas ios macos apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-freeform--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-apple-books",
    "title": "Apple Books",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-books--default.svg",
    "isMono": true,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple books ebook ios macos книги apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-books--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-apple-homekit",
    "title": "Apple HomeKit",
    "ecosystem": "apple",
    "category": "desktop",
    "file": "eco-apple-homekit--default.svg",
    "isMono": false,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple homekit smart home iot умный дом apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-apple-homekit--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-imessage-color",
    "title": "iMessage (Apple)",
    "ecosystem": "apple",
    "category": "social",
    "file": "eco-imessage-color--default.svg",
    "isMono": true,
    "sourceLabel": "Wikimedia Commons (SVG)",
    "tags": "apple imessage messages ios macos аймесседж мессенджер apple ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-imessage-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-linux-tux",
    "title": "Linux (Tux)",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-linux-tux--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Iconify Logos (SVG)",
    "tags": "linux tux kernel os линукс пингвин linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Tux",
        "file": "eco-linux-tux--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Iconify Logos",
        "file": "eco-linux-tux--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-ubuntu-color",
    "title": "Ubuntu",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-ubuntu-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux ubuntu canonical distro os убунту linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-ubuntu-color--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-ubuntu-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-kubuntu",
    "title": "Kubuntu",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-kubuntu--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux kubuntu ubuntu kde distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-kubuntu--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-lubuntu",
    "title": "Lubuntu",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-lubuntu--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux lubuntu ubuntu lxqt distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-lubuntu--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-xubuntu",
    "title": "Xubuntu",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-xubuntu--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux xubuntu ubuntu xfce distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-xubuntu--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-ubuntu-mate",
    "title": "Ubuntu MATE",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-ubuntu-mate--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux ubuntu mate distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-ubuntu-mate--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-debian-color",
    "title": "Debian",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-debian-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux debian distro server дебиан linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-debian-color--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-debian-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-fedora-color",
    "title": "Fedora",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-fedora-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux fedora redhat distro федора linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-fedora-color--default.svg",
        "isMono": false
      },
      {
        "key": "alt",
        "label": "Alt",
        "file": "eco-fedora-color--alt.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-arch-color",
    "title": "Arch Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-arch-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux arch pacman distro арч linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-arch-color--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-arch-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-linux-mint",
    "title": "Linux Mint",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-linux-mint--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux mint cinnamon distro минт linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-linux-mint--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-linux-mint--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-manjaro-color",
    "title": "Manjaro Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-manjaro-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux manjaro arch distro манджаро linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-manjaro-color--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-endeavouros",
    "title": "EndeavourOS",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-endeavouros--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux endeavouros arch distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-endeavouros--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-cachyos",
    "title": "CachyOS",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-cachyos--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux cachyos arch performance gaming distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-cachyos--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-garuda-linux",
    "title": "Garuda Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-garuda-linux--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux garuda arch gaming distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-garuda-linux--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-kali-color",
    "title": "Kali Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-kali-color--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux kali security pentest distro кали linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-kali-color--default.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-kali-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-nixos-color",
    "title": "NixOS",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-nixos-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux nixos nix declarative distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-nixos-color--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-nixos-color--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-opensuse",
    "title": "openSUSE",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-opensuse--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux opensuse suse gecko distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-opensuse--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-opensuse--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-redhat",
    "title": "Red Hat (RHEL)",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-redhat--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux redhat rhel enterprise server linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-redhat--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-redhat--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-centos",
    "title": "CentOS",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-centos--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux centos server enterprise linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-centos--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-centos--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-rocky-linux",
    "title": "Rocky Linux",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-rocky-linux--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux rocky enterprise server linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-rocky-linux--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-rocky-linux--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-almalinux",
    "title": "AlmaLinux",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-almalinux--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux almalinux enterprise server linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-almalinux--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-almalinux--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-alpine-color",
    "title": "Alpine Linux",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-alpine-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux alpine docker container minimal linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-alpine-color--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-gentoo",
    "title": "Gentoo Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-gentoo--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux gentoo source distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-gentoo--default.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-gentoo--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-void-linux",
    "title": "Void Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-void-linux--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux void runit distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-void-linux--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-zorin-os",
    "title": "Zorin OS",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-zorin-os--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux zorin desktop distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-zorin-os--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-elementary-os",
    "title": "elementary OS",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-elementary-os--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "linux elementary desktop pantheon distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-elementary-os--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-pop-os-color",
    "title": "Pop!_OS",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-pop-os-color--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux popos system76 cosmic distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-pop-os-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-mx-linux",
    "title": "MX Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-mx-linux--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux mx debian distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-mx-linux--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-nobara-linux",
    "title": "Nobara Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-nobara-linux--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux nobara fedora gaming distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-nobara-linux--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-asahi-linux",
    "title": "Asahi Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-asahi-linux--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux asahi apple silicon mac m1 m2 m3 distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-asahi-linux--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-artix-linux",
    "title": "Artix Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-artix-linux--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg / Devicon (SVG)",
    "tags": "linux artix arch openrc distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-artix-linux--default.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-artix-linux--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-slackware",
    "title": "Slackware Linux",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-slackware--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux slackware classic distro linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Официальная",
        "file": "eco-slackware--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-freebsd",
    "title": "FreeBSD",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-freebsd--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "freebsd bsd unix server os linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-freebsd--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-hyprland",
    "title": "Hyprland",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-hyprland--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux hyprland wayland tiling wm ricing linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-hyprland--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-wayland-color",
    "title": "Wayland",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-wayland-color--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux wayland display server graphics linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-wayland-color--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-flatpak",
    "title": "Flatpak",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-flatpak--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux flatpak flathub apps sandbox linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-flatpak--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-podman",
    "title": "Podman",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-podman--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons / Devicon (SVG)",
    "tags": "linux podman containers oci docker redhat linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-podman--default.svg",
        "isMono": false
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-podman--wordmark.svg",
        "isMono": false,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-proxmox",
    "title": "Proxmox VE",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-proxmox--default.svg",
    "lightFile": "eco-proxmox--light.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux proxmox vm homelab server virtualization linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-proxmox--default.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для тёмного",
        "file": "eco-proxmox--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-raspberry-pi",
    "title": "Raspberry Pi",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-raspberry-pi--default.svg",
    "lightFile": "eco-raspberry-pi--light.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux raspberry pi arm sbc hardware linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-raspberry-pi--default.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для тёмного",
        "file": "eco-raspberry-pi--light.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-tailscale",
    "title": "Tailscale",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-tailscale--dark.svg",
    "lightFile": "eco-tailscale--light.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux macos ios tailscale vpn mesh wireguard linux ecosystem",
    "variants": [
      {
        "key": "dark",
        "label": "Для тёмного",
        "file": "eco-tailscale--dark.svg",
        "isMono": false
      },
      {
        "key": "light",
        "label": "Для светлого",
        "file": "eco-tailscale--light.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-wireguard",
    "title": "WireGuard",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-wireguard--default.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux wireguard vpn tunnel security linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-wireguard--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-neovim-color",
    "title": "Neovim",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-neovim-color--default.svg",
    "lightFile": "eco-neovim-color--light.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux macos neovim nvim vim editor ide cli linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-neovim-color--default.svg",
        "isMono": false
      },
      {
        "key": "dark",
        "label": "Тёмная",
        "file": "eco-neovim-color--dark.svg",
        "isMono": true
      },
      {
        "key": "light",
        "label": "Светлая",
        "file": "eco-neovim-color--light.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-vim-color",
    "title": "Vim",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-vim-color--default.svg",
    "lightFile": "eco-vim-color--light.svg",
    "isMono": false,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux vim editor terminal cli linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-vim-color--default.svg",
        "isMono": false
      },
      {
        "key": "dark",
        "label": "Тёмная",
        "file": "eco-vim-color--dark.svg",
        "isMono": true
      },
      {
        "key": "light",
        "label": "Светлая",
        "file": "eco-vim-color--light.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-emacs-color",
    "title": "GNU Emacs",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-emacs-color--default.svg",
    "isMono": true,
    "sourceLabel": "dashboard-icons (SVG)",
    "tags": "linux macos emacs editor ide lisp linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-emacs-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-openbsd",
    "title": "OpenBSD",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-openbsd--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "openbsd bsd unix security server os linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-openbsd--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-gnome",
    "title": "GNOME",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-gnome--default.svg",
    "isMono": true,
    "sourceLabel": "Iconify Logos / Devicon (SVG)",
    "tags": "linux gnome desktop gtk environment linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Иконка",
        "file": "eco-gnome--default.svg",
        "isMono": true
      },
      {
        "key": "wordmark",
        "label": "Wordmark",
        "file": "eco-gnome--wordmark.svg",
        "isMono": true,
        "isWordmark": true
      }
    ]
  },
  {
    "slug": "eco-kde-plasma",
    "title": "KDE Plasma",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-kde-plasma--kde.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos / thesvg (SVG)",
    "tags": "linux kde plasma desktop qt environment linux ecosystem",
    "variants": [
      {
        "key": "kde",
        "label": "KDE",
        "file": "eco-kde-plasma--kde.svg",
        "isMono": false
      },
      {
        "key": "plasma",
        "label": "Plasma",
        "file": "eco-kde-plasma--plasma.svg",
        "isMono": true
      },
      {
        "key": "neon",
        "label": "KDE neon",
        "file": "eco-kde-plasma--neon.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-xfce",
    "title": "XFCE",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-xfce--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux xfce lightweight desktop environment linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-xfce--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-sway-wm",
    "title": "Sway WM",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-sway-wm--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux sway wayland tiling window manager linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-sway-wm--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-i3-wm",
    "title": "i3 WM",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-i3-wm--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux i3 x11 tiling window manager linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-i3-wm--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-snapcraft",
    "title": "Snapcraft",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-snapcraft--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux snap snapcraft ubuntu packages linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-snapcraft--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-appimage",
    "title": "AppImage",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-appimage--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux appimage portable desktop apps linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-appimage--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-gnu",
    "title": "GNU",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-gnu--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux gnu free software open source linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Официальная",
        "file": "eco-gnu--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-bash-color",
    "title": "GNU Bash",
    "ecosystem": "linux",
    "category": "agents",
    "file": "eco-bash-color--default.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos (SVG)",
    "tags": "linux bash shell terminal cli script linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-bash-color--default.svg",
        "isMono": false
      }
    ]
  },
  {
    "slug": "eco-zsh-color",
    "title": "Zsh / Oh My Zsh",
    "ecosystem": "linux",
    "category": "agents",
    "file": "eco-zsh-color--zsh.svg",
    "isMono": false,
    "sourceLabel": "Iconify Logos / Devicon (SVG)",
    "tags": "linux macos zsh ohmyzsh shell terminal cli linux ecosystem",
    "variants": [
      {
        "key": "zsh",
        "label": "Zsh",
        "file": "eco-zsh-color--zsh.svg",
        "isMono": false
      },
      {
        "key": "ohmyzsh",
        "label": "Oh My Zsh",
        "file": "eco-zsh-color--ohmyzsh.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-fish-shell",
    "title": "Fish Shell",
    "ecosystem": "linux",
    "category": "agents",
    "file": "eco-fish-shell--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux macos fish shell terminal cli linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-fish-shell--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-tmux-color",
    "title": "tmux",
    "ecosystem": "linux",
    "category": "agents",
    "file": "eco-tmux-color--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux macos tmux terminal multiplexer cli linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-tmux-color--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-linux-foundation",
    "title": "Linux Foundation",
    "ecosystem": "linux",
    "category": "brand",
    "file": "eco-linux-foundation--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux foundation cncf open source linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-linux-foundation--default.svg",
        "isMono": true
      }
    ]
  },
  {
    "slug": "eco-kdenlive",
    "title": "Kdenlive (Linux Video)",
    "ecosystem": "linux",
    "category": "desktop",
    "file": "eco-kdenlive--default.svg",
    "isMono": true,
    "sourceLabel": "thesvg (SVG)",
    "tags": "linux kdenlive kde video editor монтаж linux ecosystem",
    "variants": [
      {
        "key": "default",
        "label": "Цветная",
        "file": "eco-kdenlive--default.svg",
        "isMono": true
      }
    ]
  }
];
