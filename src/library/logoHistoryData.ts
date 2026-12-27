import { assetUrl } from './assetUrl';

// Verified historical logo evolution dataset (first -> old -> current)
// Every historical asset is verified locally under /public/assets/logo-history/ with explicit Wikimedia Commons or official brand source URLs.

export type LogoEraStage = 'first' | 'old' | 'new';

export interface LogoHistoryEra {
  key: string;
  stage: LogoEraStage;
  years: string;
  label: string;
  url: string;
  format: 'svg' | 'png';
  sourceLabel: string;
  sourceUrl: string;
  isMono?: boolean;
}

export interface BrandLogoTimeline {
  brandKey: string;
  brandName: string;
  iconIds: string[];
  eras: LogoHistoryEra[];
}

export type IconHistoryCoverageStatus = 'multi-era' | 'single-era-brand' | 'non-brand-glyph';

export interface IconHistoryResolution {
  status: IconHistoryCoverageStatus;
  timeline: BrandLogoTimeline | null;
  reason: string;
}

const LOGO_HISTORY_TIMELINES_RAW: BrandLogoTimeline[] = [
  {
    "brandKey": "apple",
    "brandName": "Apple",
    "iconIds": [
      "eco:eco-apple-official",
      "lobe:apple",
      "eco:eco-apple-pay",
      "eco:eco-apple-tv-plus",
      "eco:eco-apple-maps",
      "eco:eco-apple-podcasts-color",
      "eco:eco-apple-wallet"
    ],
    "eras": [
      {
        "key": "1976",
        "stage": "first",
        "years": "1976",
        "label": "Самый первый (Ньютон под яблоней)",
        "url": "/assets/logo-history/apple-1976.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Apple first logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_first_logo.png"
      },
      {
        "key": "1984-hollow",
        "stage": "old",
        "years": "1984–1998",
        "label": "Контурный знак Apple",
        "url": "/assets/logo-history/apple-1984-hollow.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple logo hollow.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_logo_hollow.svg",
        "isMono": true
      },
      {
        "key": "1977-1998",
        "stage": "old",
        "years": "1977–1998",
        "label": "Радужный Apple",
        "url": "/assets/logo-history/apple-1977-1998.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple Computer Logo rainbow.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_Computer_Logo_rainbow.svg"
      },
      {
        "key": "1998-2001",
        "stage": "old",
        "years": "1998–2001",
        "label": "Монохромный чёрный",
        "url": "/assets/logo-history/apple-1998-2001.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple logo black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_logo_black.svg",
        "isMono": true
      },
      {
        "key": "2001-2007",
        "stage": "old",
        "years": "2001–2007",
        "label": "Aqua / Глянцевый",
        "url": "/assets/logo-history/apple-2001-2007.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple-logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_logo_grey.svg"
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Современный минимализм",
        "url": "/assets/logo-history/apple-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple logo grey.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_logo_grey.svg"
      },
      {
        "key": "2017-white",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Белый логотип Apple (для тёмного фона)",
        "url": "/assets/logo-history/apple-2017-white.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple logo white.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_logo_white.svg"
      },
      {
        "key": "2020-store",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Знак Apple Store",
        "url": "/assets/logo-history/apple-2020-store.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple Store logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_Store_logo.svg"
      }
    ]
  },
  {
    "brandKey": "google",
    "brandName": "Google",
    "iconIds": [
      "lobe:google",
      "lobe:googlecloud",
      "lobe:aistudio",
      "eco:eco-google-search-console",
      "eco:eco-google-one",
      "eco:eco-google-assistant",
      "eco:eco-google-lens"
    ],
    "eras": [
      {
        "key": "1998",
        "stage": "first",
        "years": "1998",
        "label": "Самый первый (Baskerville)",
        "url": "/assets/logo-history/google-1998.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Google 1998 logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_1998_logo.png"
      },
      {
        "key": "1998-1999",
        "stage": "old",
        "years": "1998–1999",
        "label": "С восклицательным знаком",
        "url": "/assets/logo-history/google-1998-1999.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google logo (1998-1999).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_logo_(1998-1999).svg"
      },
      {
        "key": "2010-2013",
        "stage": "old",
        "years": "2010–2013",
        "label": "С мягкой тенью (Catull)",
        "url": "/assets/logo-history/google-2010-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google logo (2010-2013).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_logo_(2010-2013).svg"
      },
      {
        "key": "2013-2015",
        "stage": "old",
        "years": "2013–2015",
        "label": "Плоский с засечками",
        "url": "/assets/logo-history/google-2013-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google logo (2013-2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google2013logo.svg"
      },
      {
        "key": "2015-now",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Новый Wordmark (Product Sans)",
        "url": "/assets/logo-history/google-2015-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google 2015 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_2015_logo.svg"
      },
      {
        "key": "2015-g",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Новый символ G",
        "url": "/assets/logo-history/google-2015-g.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google \"G\" logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_%22G%22_logo.svg"
      },
      {
        "key": "2025-favicon",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Favicon Google G (2025)",
        "url": "/assets/logo-history/google-2025-favicon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Favicon 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Favicon_2025.svg"
      }
    ]
  },
  {
    "brandKey": "openai",
    "brandName": "OpenAI",
    "iconIds": [
      "lobe:openai",
      "eco:eco-chatgpt",
      "studio:codex-app",
      "lobe:codex",
      "eco:eco-openai-gym"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2017",
        "label": "Самый первый логотип",
        "url": "/assets/logo-history/openai-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenAI Logo 2015.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenAI_Logo_2015.svg",
        "isMono": true
      },
      {
        "key": "2017-2022",
        "stage": "old",
        "years": "2017–2022",
        "label": "Первый цветок (blossom)",
        "url": "/assets/logo-history/openai-2017-2022.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenAI 2017-22 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenAI_2017-22_logo.svg",
        "isMono": true
      },
      {
        "key": "2017-wordmark",
        "stage": "old",
        "years": "2017–2022",
        "label": "Старый Wordmark",
        "url": "/assets/logo-history/openai-2017-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenAI wordmark 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenAI_wordmark_2017.svg",
        "isMono": true
      },
      {
        "key": "2025-symbol",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Blossom (2025)",
        "url": "/assets/logo-history/openai-2025-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenAI logo 2025 (symbol).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenAI_logo_2025_(symbol).svg",
        "isMono": true
      },
      {
        "key": "2025-wordmark",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Wordmark (OpenAI Sans)",
        "url": "/assets/logo-history/openai-2025-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenAI logo 2025 (wordmark).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenAI_logo_2025_(wordmark).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "microsoft",
    "brandName": "Microsoft",
    "iconIds": [
      "lobe:microsoft"
    ],
    "eras": [
      {
        "key": "1975",
        "stage": "first",
        "years": "1975–1980",
        "label": "Самый первый (диско-шрифт)",
        "url": "/assets/logo-history/microsoft-1975.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft logo (1975).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_logo_(1975).svg",
        "isMono": true
      },
      {
        "key": "1980",
        "stage": "old",
        "years": "1980–1982",
        "label": "Метал-шрифт 1980",
        "url": "/assets/logo-history/microsoft-1980.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft logo (1980).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_logo_(1980).svg",
        "isMono": true
      },
      {
        "key": "1982",
        "stage": "old",
        "years": "1982–1987",
        "label": "«Blibbet» с полосатой O",
        "url": "/assets/logo-history/microsoft-1982.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft logo (1982).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_logo_(1982).svg",
        "isMono": true
      },
      {
        "key": "1987",
        "stage": "old",
        "years": "1987–2012",
        "label": "«Pacman» (курсивный)",
        "url": "/assets/logo-history/microsoft-1987.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft logo (1987).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_logo_(1987).svg",
        "isMono": true
      },
      {
        "key": "2012-now",
        "stage": "new",
        "years": "2012–н.в.",
        "label": "Новый (4 квадрата + Segoe)",
        "url": "/assets/logo-history/microsoft-2012-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft logo (2012).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_logo_(2012).svg"
      },
      {
        "key": "1985-win1",
        "stage": "old",
        "years": "1985–1989",
        "label": "Первый логотип Windows 1.0",
        "url": "/assets/logo-history/microsoft-1985-win1.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Windows logo - 1985-1989.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Windows_logo_-_1985-1989.svg"
      },
      {
        "key": "1992-win95",
        "stage": "new",
        "years": "1992–2001",
        "label": "Классический флаг Windows 3.1/95/98",
        "url": "/assets/logo-history/microsoft-1992-win95.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Windows Logo (1992-2001).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Windows_Logo_(1992-2001).svg"
      },
      {
        "key": "2012-win8",
        "stage": "old",
        "years": "2012–2015",
        "label": "Голубое окно Windows 8/10",
        "url": "/assets/logo-history/microsoft-2012-win8.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Windows logo - 2012.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Windows_logo_-_2012.svg"
      },
      {
        "key": "2021-win11",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Прямой квадрат Windows 11",
        "url": "/assets/logo-history/microsoft-2021-win11.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Windows logo - 2021 (Black).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Windows_logo_-_2021_(Black).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "ibm",
    "brandName": "IBM",
    "iconIds": [
      "lobe:ibm"
    ],
    "eras": [
      {
        "key": "1947",
        "stage": "first",
        "years": "1947–1956",
        "label": "Первый IBM (Beton Bold)",
        "url": "/assets/logo-history/ibm-1947.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (IBM Logo 1947 1956.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:IBM_Logo_1947_1956.svg",
        "isMono": true
      },
      {
        "key": "1956",
        "stage": "old",
        "years": "1956–1972",
        "label": "Пол Рэнд (City Medium)",
        "url": "/assets/logo-history/ibm-1956.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (IBM Logo 1956 1972.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:IBM_Logo_1956_1972.svg",
        "isMono": true
      },
      {
        "key": "1972-now",
        "stage": "new",
        "years": "1972–н.в.",
        "label": "Новый (8 полос Пола Рэнда)",
        "url": "/assets/logo-history/ibm-1972-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (IBM logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:IBM_logo.svg"
      }
    ]
  },
  {
    "brandKey": "intel",
    "brandName": "Intel",
    "iconIds": [
      "brand:intel"
    ],
    "eras": [
      {
        "key": "1968",
        "stage": "first",
        "years": "1968–2006",
        "label": "Самый первый (опущенная «e»)",
        "url": "/assets/logo-history/intel-1968.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Intel logo (1968-2006).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_logo_(1968-2006).svg"
      },
      {
        "key": "2006",
        "stage": "old",
        "years": "2006–2020",
        "label": "Овальный «Leap Ahead»",
        "url": "/assets/logo-history/intel-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Intel logo (2006-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_logo_(2006-2020).svg"
      },
      {
        "key": "2020",
        "stage": "old",
        "years": "2020–2023",
        "label": "Плоский синий (2020)",
        "url": "/assets/logo-history/intel-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Intel logo (2020, light blue).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_logo_(2020,_light_blue).svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый минимализм (2023)",
        "url": "/assets/logo-history/intel-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Intel logo 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_logo_2023.svg"
      }
    ]
  },
  {
    "brandKey": "amd",
    "brandName": "AMD",
    "iconIds": [
      "brand:amd",
      "lobe:amdradeoncloud"
    ],
    "eras": [
      {
        "key": "pre-2013",
        "stage": "first",
        "years": "1969–2013",
        "label": "Классический зелёный AMD",
        "url": "/assets/logo-history/amd-pre-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (AMD logo pre-2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_logo_pre-2013.svg"
      },
      {
        "key": "2013-now",
        "stage": "new",
        "years": "2013–н.в.",
        "label": "Новый монохромный AMD",
        "url": "/assets/logo-history/amd-2013-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (AMD Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_Logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "nvidia",
    "brandName": "Nvidia",
    "iconIds": [
      "lobe:nvidia"
    ],
    "eras": [
      {
        "key": "1993-2006",
        "stage": "first",
        "years": "1993–2006",
        "label": "Первый наклонный Wordmark",
        "url": "/assets/logo-history/nvidia-1993-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Nvidia Wordmark Logo (Old).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia_Wordmark_Logo_(Old).svg"
      },
      {
        "key": "2006-now",
        "stage": "new",
        "years": "2006–н.в.",
        "label": "Новый зелёный глаз Nvidia",
        "url": "/assets/logo-history/nvidia-2006-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Nvidia logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia_logo.svg"
      }
    ]
  },
  {
    "brandKey": "adobe",
    "brandName": "Adobe",
    "iconIds": [
      "lobe:adobe",
      "lobe:adobefirefly"
    ],
    "eras": [
      {
        "key": "1982",
        "stage": "first",
        "years": "1982–1990",
        "label": "Самый первый (Марва Уорнок)",
        "url": "/assets/logo-history/adobe-1982.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Adobe Systems Logo 002.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adobe_Systems_Logo_002.svg",
        "isMono": true
      },
      {
        "key": "1990",
        "stage": "old",
        "years": "1990–1993",
        "label": "Квадратный «A» (1990)",
        "url": "/assets/logo-history/adobe-1990.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Adobe 1990 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adobe_1990_logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2020",
        "label": "Чёрный текст + красный A",
        "url": "/assets/logo-history/adobe-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Adobe logo and wordmark (2017).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adobe_logo_and_wordmark_(2017).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый красный Adobe (2020)",
        "url": "/assets/logo-history/adobe-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Adobe Corporate logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adobe_Corporate_logo.svg"
      }
    ]
  },
  {
    "brandKey": "android",
    "brandName": "Android",
    "iconIds": [
      "eco:eco-android-color",
      "eco:eco-android-auto",
      "eco:eco-android-studio-color"
    ],
    "eras": [
      {
        "key": "2007",
        "stage": "first",
        "years": "2007–2014",
        "label": "Первый Bugdroid + шрифт",
        "url": "/assets/logo-history/android-2007.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Android logo (2007-2014).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Android_logo_(2007-2014).svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2019",
        "label": "Плоский зелёный (2015)",
        "url": "/assets/logo-history/android-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Android logo (2015-2019).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Android_logo_(2015-2019).svg"
      },
      {
        "key": "2019",
        "stage": "old",
        "years": "2019–2023",
        "label": "Голова робота + чёрный текст",
        "url": "/assets/logo-history/android-2019.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Android logo (2019-2023).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Android_logo_(2019-2023).svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый 3D Bugdroid (2023)",
        "url": "/assets/logo-history/android-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (3D Android logo (2023).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:3D_Android_logo_(2023).svg"
      }
    ]
  },
  {
    "brandKey": "youtube",
    "brandName": "YouTube",
    "iconIds": [
      "social:youtube-color",
      "eco:eco-youtube-studio",
      "eco:eco-youtube-music-color",
      "eco:eco-youtube-tv",
      "eco:eco-youtube-kids",
      "eco:eco-youtube-shorts-color"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2011",
        "label": "Самый первый (глянцевый Tube)",
        "url": "/assets/logo-history/youtube-2005.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo of YouTube (2005-2011).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_of_YouTube_(2006-2011).svg"
      },
      {
        "key": "2011",
        "stage": "old",
        "years": "2011–2013",
        "label": "Тёмно-красный градиент",
        "url": "/assets/logo-history/youtube-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo of YouTube (2011-2013).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_of_YouTube_(2011-2013).svg"
      },
      {
        "key": "2013",
        "stage": "old",
        "years": "2013–2015",
        "label": "Плоский Tube (2013)",
        "url": "/assets/logo-history/youtube-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo of YouTube (2013-2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_of_YouTube_(2013-2015).svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2017",
        "label": "Обновлённый красный (2015)",
        "url": "/assets/logo-history/youtube-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo of YouTube (2015-2017).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_of_YouTube_(2015-2017).svg"
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Новый (кнопка Play слева)",
        "url": "/assets/logo-history/youtube-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (YouTube Logo 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:YouTube_Logo_2017.svg"
      }
    ]
  },
  {
    "brandKey": "chrome",
    "brandName": "Google Chrome",
    "iconIds": [
      "eco:eco-chrome-color",
      "eco:eco-chrome-devtools",
      "eco:eco-chrome-remote-desktop",
      "eco:eco-chrome-web-store",
      "eco:eco-google-cast"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2014",
        "label": "Первая плоская версия (2011)",
        "url": "/assets/logo-history/chrome-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chrome icon (March 2011).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chrome_icon_(March_2011).svg"
      },
      {
        "key": "2015-wordmark",
        "stage": "old",
        "years": "2015–2022",
        "label": "Полный логотип Chrome с текстом (2015)",
        "url": "/assets/logo-history/chrome-2015-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chrome logo with wordmark (2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chrome_logo_with_wordmark_(2015).svg"
      },
      {
        "key": "2014",
        "stage": "old",
        "years": "2014–2022",
        "label": "Material Design с тенями",
        "url": "/assets/logo-history/chrome-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chrome icon (September 2014).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chrome_icon_(September_2014).svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый без теней (2022)",
        "url": "/assets/logo-history/chrome-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chrome icon (February 2022).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chrome_icon_(February_2022).svg"
      }
    ]
  },
  {
    "brandKey": "gmail",
    "brandName": "Gmail",
    "iconIds": [
      "eco:eco-gmail"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2014",
        "label": "Объёмный конверт (2011)",
        "url": "/assets/logo-history/gmail-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gmail Icon (2011–2014).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gmail_Icon_(2011%E2%80%932014).svg"
      },
      {
        "key": "2013",
        "stage": "old",
        "years": "2013–2020",
        "label": "Плоский красный конверт",
        "url": "/assets/logo-history/gmail-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gmail Icon (2013-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gmail_Icon_(2013-2020).svg"
      },
      {
        "key": "2020",
        "stage": "old",
        "years": "2020–2026",
        "label": "4-цветная M (Workspace)",
        "url": "/assets/logo-history/gmail-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gmail icon (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gmail_icon_(2020).svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый градиент M (2026)",
        "url": "/assets/logo-history/gmail-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gmail icon (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gmail_icon_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "google-drive",
    "brandName": "Google Drive",
    "iconIds": [
      "eco:eco-google-drive"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2020",
        "label": "Острый треугольник (2014)",
        "url": "/assets/logo-history/google-drive-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Drive logo (2014-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Drive_logo_(2014-2020).svg"
      },
      {
        "key": "2020",
        "stage": "old",
        "years": "2020–2026",
        "label": "Скруглённый Workspace (2020)",
        "url": "/assets/logo-history/google-drive-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Drive icon (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Drive_icon_(2020).svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый градиент (2026)",
        "url": "/assets/logo-history/google-drive-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Drive icon (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Drive_icon_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "google-maps",
    "brandName": "Google Maps",
    "iconIds": [
      "eco:eco-google-maps"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2015",
        "label": "Карта с булавкой (2014)",
        "url": "/assets/logo-history/google-maps-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Maps icon (2014-2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Maps_icon_(2014-2015).svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2020",
        "label": "Квадратная карта с буквой G",
        "url": "/assets/logo-history/google-maps-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Maps icon (2015-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Maps_icon_(2015-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый 4-цветный пин",
        "url": "/assets/logo-history/google-maps-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Maps icon (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Maps_icon_(2020).svg"
      }
    ]
  },
  {
    "brandKey": "google-photos",
    "brandName": "Google Photos",
    "iconIds": [
      "eco:eco-google-photos"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2015",
        "label": "Первый вертушка (Google+)",
        "url": "/assets/logo-history/google-photos-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Photos icon (2013–2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Photos_icon_(2013%E2%80%932015).svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2020",
        "label": "Оригами-вертушка (2015)",
        "url": "/assets/logo-history/google-photos-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Photos icon (2015-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Photos_icon_(2015-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый скруглённый (2020)",
        "url": "/assets/logo-history/google-photos-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Photos icon (2020-2025).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Photos_icon_(2020-2025).svg"
      }
    ]
  },
  {
    "brandKey": "google-play",
    "brandName": "Google Play",
    "iconIds": [
      "eco:eco-google-play",
      "eco:eco-google-play-games",
      "eco:eco-google-play-books"
    ],
    "eras": [
      {
        "key": "2012",
        "stage": "first",
        "years": "2012–2016",
        "label": "Первый треугольник (2012)",
        "url": "/assets/logo-history/google-play-2012.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Play 2012-2016 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Play_2012-2016_icon.svg"
      },
      {
        "key": "2016",
        "stage": "old",
        "years": "2016–2022",
        "label": "Яркий плоский (2016)",
        "url": "/assets/logo-history/google-play-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Play 2016 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Play_2016_logo.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый скруглённый (2022)",
        "url": "/assets/logo-history/google-play-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Play 2022 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Play_2022_logo.svg"
      }
    ]
  },
  {
    "brandKey": "google-calendar",
    "brandName": "Google Calendar",
    "iconIds": [
      "eco:eco-google-calendar"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2020",
        "label": "Синий календарь (2015)",
        "url": "/assets/logo-history/google-calendar-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Calendar icon (2015-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Calendar_icon_(2015-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый 4-цветный 31 (2020)",
        "url": "/assets/logo-history/google-calendar-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Calendar icon (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Calendar_icon_(2020).svg"
      }
    ]
  },
  {
    "brandKey": "google-chat",
    "brandName": "Google Chat",
    "iconIds": [
      "social:us-googlechat"
    ],
    "eras": [
      {
        "key": "2017-hangouts",
        "stage": "first",
        "years": "2017–2020",
        "label": "Самый первый Hangouts Chat",
        "url": "/assets/logo-history/google-chat-2017-hangouts.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chat logo (2017-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chat_logo_(2017-2020).svg"
      },
      {
        "key": "2020",
        "stage": "old",
        "years": "2020–2023",
        "label": "Зелёный диалог (2020)",
        "url": "/assets/logo-history/google-chat-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chat icon (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chat_icon_(2020).svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый 4-цветный (2023)",
        "url": "/assets/logo-history/google-chat-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chat icon (2023).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chat_icon_(2023).svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый Google Chat (2026)",
        "url": "/assets/logo-history/google-chat-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Chat Logo 05.2026.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Chat_Logo_05.2026.svg"
      }
    ]
  },
  {
    "brandKey": "google-forms",
    "brandName": "Google Forms",
    "iconIds": [
      "eco:eco-google-forms"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2020",
        "label": "Старый лист (2014)",
        "url": "/assets/logo-history/google-forms-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Forms logo (2014-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Forms_logo_(2014-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый Workspace (2020)",
        "url": "/assets/logo-history/google-forms-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Forms 2020 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Forms_2020_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "facebook",
    "brandName": "Facebook",
    "iconIds": [
      "social:facebook-color",
      "social:us-fb-gaming",
      "social:us-fb-live"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2019",
        "label": "Классический квадрат (2013)",
        "url": "/assets/logo-history/facebook-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Facebook icon 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facebook_icon_2013.svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2019",
        "label": "Старый Wordmark (2015)",
        "url": "/assets/logo-history/facebook-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Facebook New Logo (2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facebook_New_Logo_(2015).svg"
      },
      {
        "key": "2019",
        "stage": "old",
        "years": "2019–2023",
        "label": "Синий градиентный круг",
        "url": "/assets/logo-history/facebook-2019.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Facebook Logo (2019).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facebook_Logo_(2019).svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый тёмно-синий (2023)",
        "url": "/assets/logo-history/facebook-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (2023 Facebook icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:2023_Facebook_icon.svg"
      }
    ]
  },
  {
    "brandKey": "messenger",
    "brandName": "Messenger",
    "iconIds": [
      "social:messenger-color"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2018",
        "label": "Голубая молния (2013)",
        "url": "/assets/logo-history/messenger-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Facebook Messenger logo 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facebook_Messenger_logo_2013.svg"
      },
      {
        "key": "2018",
        "stage": "old",
        "years": "2018–2020",
        "label": "Синий редизайн (2018)",
        "url": "/assets/logo-history/messenger-2018.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Facebook Messenger logo 2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facebook_Messenger_logo_2018.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Градиент Meta (2020)",
        "url": "/assets/logo-history/messenger-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Facebook Messenger logo 2020.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facebook_Messenger_logo_2020.svg"
      }
    ]
  },
  {
    "brandKey": "instagram",
    "brandName": "Instagram",
    "iconIds": [
      "social:instagram-color"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2016",
        "label": "Самая первая ретро-камера",
        "url": "/assets/logo-history/instagram-2010.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Instagram-Icon.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Instagram-Icon.png"
      },
      {
        "key": "2016",
        "stage": "old",
        "years": "2016–2022",
        "label": "Первый плоский градиент (2016)",
        "url": "/assets/logo-history/instagram-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Instagram logo 2016.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Instagram_logo_2016.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый яркий градиент (2022)",
        "url": "/assets/logo-history/instagram-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Instagram logo 2022.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Instagram_logo_2022.svg"
      }
    ]
  },
  {
    "brandKey": "twitter-x",
    "brandName": "X (Twitter)",
    "iconIds": [
      "social:x-official",
      "social:twitter-classic"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2012",
        "label": "Ранняя птичка Ларри (2010)",
        "url": "/assets/logo-history/twitter-x-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Twitter 2010 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Twitter_2010_logo.svg"
      },
      {
        "key": "2012",
        "stage": "old",
        "years": "2012–2023",
        "label": "Классическая птичка Twitter",
        "url": "/assets/logo-history/twitter-x-2012.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Twitter 2012 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Twitter_2012_logo.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый символ X (2023)",
        "url": "/assets/logo-history/twitter-x-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (X logo 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:X_logo_2023.svg",
        "isMono": true
      },
      {
        "key": "2023-outline",
        "stage": "new",
        "years": "2023",
        "label": "Первая версия X с тонким контуром",
        "url": "/assets/logo-history/twitter-x-2023-outline.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (X logo 2023 original.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:X_logo_2023_original.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "telegram",
    "brandName": "Telegram",
    "iconIds": [
      "social:telegram-color",
      "studio:telegram-official"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2019",
        "label": "Самый первый самолётик (2013)",
        "url": "/assets/logo-history/telegram-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Telegram 2013 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Telegram_2013_logo.svg"
      },
      {
        "key": "2018-x",
        "stage": "old",
        "years": "2018–2019",
        "label": "Тёмный логотип Telegram X",
        "url": "/assets/logo-history/telegram-2018-x.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Telegram X 2019 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Telegram_X_2019_Logo.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый минималистичный (2019)",
        "url": "/assets/logo-history/telegram-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Telegram 2019 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Telegram_2019_Logo.svg"
      },
      {
        "key": "2019-wordmark",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Полный логотип Telegram с текстом",
        "url": "/assets/logo-history/telegram-2019-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Telegram text logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Telegram_text_logo.svg"
      },
      {
        "key": "2019-mono",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Монохромный символ Telegram",
        "url": "/assets/logo-history/telegram-2019-mono.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Telegram black logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Telegram_black_logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "whatsapp",
    "brandName": "WhatsApp",
    "iconIds": [
      "social:whatsapp-color"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2024",
        "label": "Классическая зелёная трубка",
        "url": "/assets/logo-history/whatsapp-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (WhatsApp.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:WhatsApp.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый логотип (2024)",
        "url": "/assets/logo-history/whatsapp-2024-now.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (WhatsApp Logo 2024.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:WhatsApp_Logo_2024.png"
      }
    ]
  },
  {
    "brandKey": "viber",
    "brandName": "Viber",
    "iconIds": [
      "social:eu-viber"
    ],
    "eras": [
      {
        "key": "2017",
        "stage": "first",
        "years": "2017–2018",
        "label": "Rakuten Viber (2017)",
        "url": "/assets/logo-history/viber-2017.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Rakuten Viber new 2017 logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rakuten_Viber_new_2017_logo.png"
      },
      {
        "key": "2018",
        "stage": "old",
        "years": "2018–2020",
        "label": "Фиолетовая трубка (2018)",
        "url": "/assets/logo-history/viber-2018.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Viber logo 2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Viber_logo_2018.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый Rakuten Viber (2020)",
        "url": "/assets/logo-history/viber-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rakuten Viber logo 2020.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rakuten_Viber_logo_2020.svg"
      }
    ]
  },
  {
    "brandKey": "skype",
    "brandName": "Skype",
    "iconIds": [
      "social:skype-color"
    ],
    "eras": [
      {
        "key": "2017",
        "stage": "first",
        "years": "2017–2019",
        "label": "Облачко Skype (2017)",
        "url": "/assets/logo-history/skype-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Skype logo 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skype_logo_2017.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Fluent Design (2019)",
        "url": "/assets/logo-history/skype-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Skype logo (2019–present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skype_logo_(2019%E2%80%93present).svg"
      }
    ]
  },
  {
    "brandKey": "discord",
    "brandName": "Discord",
    "iconIds": [
      "social:discord-color"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2021",
        "label": "Первый Clyde + Uni Sans",
        "url": "/assets/logo-history/discord-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Discord Color Text Logo (2015-2021).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Discord_Color_Text_Logo_(2015-2021).svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый Blurple + Ginto (2021)",
        "url": "/assets/logo-history/discord-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Discord colour textlogo (2021).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Discord_colour_textlogo_(2021).svg"
      }
    ]
  },
  {
    "brandKey": "slack",
    "brandName": "Slack",
    "iconIds": [
      "social:slack-color"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2019",
        "label": "Первый наклонный # хештег",
        "url": "/assets/logo-history/slack-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Slack Logo Pre 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Slack_Logo_Pre_2019.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый геометрический (2019)",
        "url": "/assets/logo-history/slack-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Slack Technologies Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Slack_Technologies_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "linkedin",
    "brandName": "LinkedIn",
    "iconIds": [
      "social:linkedin-color"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2019",
        "label": "Тёмно-синий LinkedIn (2013)",
        "url": "/assets/logo-history/linkedin-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (LinkedIn Logo 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:LinkedIn_Logo_2013.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый фирменный синий (2021)",
        "url": "/assets/logo-history/linkedin-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (LinkedIn 2021.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:LinkedIn_2021.svg"
      }
    ]
  },
  {
    "brandKey": "spotify",
    "brandName": "Spotify",
    "iconIds": [
      "social:spotify-color"
    ],
    "eras": [
      {
        "key": "2008",
        "stage": "first",
        "years": "2008–2012",
        "label": "Самый первый (волна над O)",
        "url": "/assets/logo-history/spotify-2008.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Spotify logo 2008–2012.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spotify_logo_2008%E2%80%932012.svg"
      },
      {
        "key": "2012-shiny",
        "stage": "old",
        "years": "2012–2013",
        "label": "Глянцевая иконка Spotify (2012)",
        "url": "/assets/logo-history/spotify-2012-shiny.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Spotify Shiny Icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spotify_Shiny_Icon.svg"
      },
      {
        "key": "2013",
        "stage": "old",
        "years": "2013–2015",
        "label": "Светло-зелёный плоский (2013)",
        "url": "/assets/logo-history/spotify-2013.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Spotify 2013 (logo).png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spotify_2013_(logo).png"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2024",
        "label": "Ярко-зелёный (Gotham)",
        "url": "/assets/logo-history/spotify-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Spotify logo with text.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spotify_logo_with_text.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый Spotify Mix (2024)",
        "url": "/assets/logo-history/spotify-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (2024 Spotify Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:2024_Spotify_Logo.svg"
      },
      {
        "key": "2024-icon",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Круглый символ Spotify (без текста)",
        "url": "/assets/logo-history/spotify-2024-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Spotify icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spotify_icon.svg"
      }
    ]
  },
  {
    "brandKey": "twitch",
    "brandName": "Twitch",
    "iconIds": [
      "social:twitch-color"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2019",
        "label": "Первый тёмно-фиолетовый",
        "url": "/assets/logo-history/twitch-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Twitch logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Twitch_logo.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый яркий фиолетовый (2019)",
        "url": "/assets/logo-history/twitch-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Twitch logo 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Twitch_logo_2019.svg"
      }
    ]
  },
  {
    "brandKey": "patreon",
    "brandName": "Patreon",
    "iconIds": [
      "social:patreon-color"
    ],
    "eras": [
      {
        "key": "2017",
        "stage": "first",
        "years": "2017–2023",
        "label": "Коралловый круг и линия",
        "url": "/assets/logo-history/patreon-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Patreon logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Patreon_logo.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый органический «P» (2023)",
        "url": "/assets/logo-history/patreon-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Patreon logo (2023).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Patreon_logo_(2023).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "medium",
    "brandName": "Medium",
    "iconIds": [
      "social:us-medium"
    ],
    "eras": [
      {
        "key": "2017",
        "stage": "first",
        "years": "2017–2020",
        "label": "Засечная буква M",
        "url": "/assets/logo-history/medium-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Medium (website) logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Medium_(website)_logo.svg",
        "isMono": true
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый (3 эллипса + Wordmark)",
        "url": "/assets/logo-history/medium-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Medium logo Wordmark Black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Medium_logo_Wordmark_Black.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "wechat",
    "brandName": "WeChat (微信)",
    "iconIds": [
      "social:cn-wechat"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2018",
        "label": "Старый градиентный WeChat",
        "url": "/assets/logo-history/wechat-2011.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Wechat-logo-english-old.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wechat-logo-english-old.png"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый плоский WeChat",
        "url": "/assets/social-icons/cn-wechat.svg",
        "format": "svg",
        "sourceLabel": "WeChat Official",
        "sourceUrl": "https://www.wechat.com/"
      }
    ]
  },
  {
    "brandKey": "xiaomi",
    "brandName": "Xiaomi (小米)",
    "iconIds": [
      "social:cn-xiaomi",
      "lobe:xiaomimimo"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2021",
        "label": "Квадратный оранжевый MI",
        "url": "/assets/logo-history/xiaomi-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Xiaomi logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xiaomi_logo.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый суперэллипс (Кэнъя Хара)",
        "url": "/assets/logo-history/xiaomi-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Xiaomi logo (2021-).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xiaomi_logo_(2021-).svg"
      }
    ]
  },
  {
    "brandKey": "vk",
    "brandName": "ВКонтакте (VK)",
    "iconIds": [
      "social:ru-vk",
      "social:ru-vkvideo",
      "social:ru-vkclips",
      "social:ru-vkcalls",
      "social:ru-vkplay",
      "social:ru-marusia"
    ],
    "eras": [
      {
        "key": "2006",
        "stage": "first",
        "years": "2006–2012",
        "label": "Самый первый (ВКонтакте 2006)",
        "url": "/assets/logo-history/vk-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VKontakte logo2006.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VKontakte_logo2006.svg"
      },
      {
        "key": "2012",
        "stage": "old",
        "years": "2012–2021",
        "label": "Синий квадрат VK.com",
        "url": "/assets/logo-history/vk-2012.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VK.com-logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VK.com-logo.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый яркий VK (2021)",
        "url": "/assets/logo-history/vk-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VK Compact Logo (2021-present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VK_Compact_Logo_(2021-present).svg"
      },
      {
        "key": "2021-full",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Полный логотип ВКонтакте (2021)",
        "url": "/assets/logo-history/vk-2021-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VK Full Logo (2021-present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VK_Full_Logo_(2021-present).svg"
      },
      {
        "key": "2021-mono",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Монохромный полный логотип VK",
        "url": "/assets/logo-history/vk-2021-mono.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VK Monochrome Full Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VK_Monochrome_Full_Logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "yandex",
    "brandName": "Яндекс",
    "iconIds": [
      "social:ru-yandex",
      "lobe:yandex",
      "social:ru-yandex-id",
      "social:ru-yandex-cloud",
      "social:ru-yandex-messenger",
      "social:ru-yandex-market",
      "social:ru-yandexpracticum",
      "social:ru-alice",
      "social:ru-yandex-aistudio"
    ],
    "eras": [
      {
        "key": "2008",
        "stage": "first",
        "years": "2008–2021",
        "label": "Классический с засечками",
        "url": "/assets/logo-history/yandex-2008.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Yandex logo Cyrillic.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_logo_Cyrillic.png"
      },
      {
        "key": "2012-browser-old",
        "stage": "old",
        "years": "2012–2021",
        "label": "Старый логотип Яндекс.Браузера",
        "url": "/assets/logo-history/yandex-2012-browser-old.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Yandex browser old logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_browser_old_logo.png"
      },
      {
        "key": "2021-ru",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый кириллический (2021)",
        "url": "/assets/logo-history/yandex-2021-ru.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex logo 2021 Russian.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_logo_2021_Russian.svg"
      },
      {
        "key": "2021-en",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый международный (2021)",
        "url": "/assets/logo-history/yandex-2021-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex official logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_official_logo.svg"
      },
      {
        "key": "2021-browser",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новая иконка Яндекс Браузера",
        "url": "/assets/logo-history/yandex-2021-browser.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Browser icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Browser_icon.svg"
      },
      {
        "key": "2021-browser-wordmark",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Полный логотип Яндекс Браузера",
        "url": "/assets/logo-history/yandex-2021-browser-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Browser wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Browser_wordmark.svg"
      }
    ]
  },
  {
    "brandKey": "mts",
    "brandName": "МТС",
    "iconIds": [
      "social:ru-mts"
    ],
    "eras": [
      {
        "key": "1993",
        "stage": "first",
        "years": "1993–2002",
        "label": "Самый первый жёлтый МТС",
        "url": "/assets/logo-history/mts-1993.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (MTS logo 1993 - 2002.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MTS_logo_1993_-_2002.png"
      },
      {
        "key": "2006",
        "stage": "old",
        "years": "2006–2010",
        "label": "Первое белое яйцо (2006)",
        "url": "/assets/logo-history/mts-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MTS logo 2006 - 2010.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MTS_logo_2006_-_2010.svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2023",
        "label": "Плоское яйцо (2015)",
        "url": "/assets/logo-history/mts-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MTS logo 2015.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MTS_logo_2015.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый красный квадрат (2023)",
        "url": "/assets/logo-history/mts-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo МТС (2023).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_%D0%9C%D0%A2%D0%A1_(2023).svg"
      }
    ]
  },
  {
    "brandKey": "beeline",
    "brandName": "Билайн",
    "iconIds": [
      "social:ru-beeline"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2021",
        "label": "Классический полосатый шар",
        "url": "/assets/logo-history/beeline-2005.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (BeeLine logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:BeeLine_logo.png"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый минимализм «билайн» (2021)",
        "url": "/assets/logo-history/beeline-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Beeline Russia logo 2021 horizontal.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beeline_Russia_logo_2021_horizontal.svg"
      }
    ]
  },
  {
    "brandKey": "megafon",
    "brandName": "МегаФон",
    "iconIds": [
      "social:ru-megafon"
    ],
    "eras": [
      {
        "key": "2002",
        "stage": "first",
        "years": "2002–2007",
        "label": "Первый логотип (2002–2007)",
        "url": "/assets/logo-history/megafon-2002.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (MegaFon logo 2002 - 2007.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MegaFon_logo_2002_-_2007.png"
      },
      {
        "key": "2013-now",
        "stage": "new",
        "years": "2013–н.в.",
        "label": "Новый зелёный МегаФон",
        "url": "/assets/logo-history/megafon-2013-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MegaFon logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MegaFon_logo.svg"
      }
    ]
  },
  {
    "brandKey": "sber",
    "brandName": "Сбер (Сбербанк)",
    "iconIds": [
      "social:ru-sber",
      "social:ru-gigachat"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2020",
        "label": "Старый «Сбербанк» (3 полосы)",
        "url": "/assets/logo-history/sber-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo Sberbank.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Sberbank.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый «Сбер» с галочкой (2020)",
        "url": "/assets/logo-history/sber-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Sberbank Logo 2020.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sberbank_Logo_2020.svg"
      }
    ]
  },
  {
    "brandKey": "tbank",
    "brandName": "Т-Банк (Тинькофф)",
    "iconIds": [
      "social:ru-tbank"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2024",
        "label": "Старый Тинькофф Банк (герб)",
        "url": "/assets/logo-history/tbank-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tinkoff Bank logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tinkoff_Bank_logo.svg"
      },
      {
        "key": "2024-t",
        "stage": "old",
        "years": "2024",
        "label": "Переходный щит Тинькофф (2024)",
        "url": "/assets/logo-history/tbank-2024-t.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tinkoff logo 2024.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tinkoff_logo_2024.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый Т-Банк (2024)",
        "url": "/assets/logo-history/tbank-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (T-Bank EN logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:T-Bank_EN_logo.svg"
      }
    ]
  },
  {
    "brandKey": "odnoklassniki",
    "brandName": "Одноклассники (OK)",
    "iconIds": [
      "social:ru-odnoklassniki"
    ],
    "eras": [
      {
        "key": "2006",
        "stage": "first",
        "years": "2006–2014",
        "label": "Старый логотип Одноклассники",
        "url": "/assets/logo-history/odnoklassniki-2006.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Odnoklasniki.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Odnoklasniki.png"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый редизайн OK (2023)",
        "url": "/assets/logo-history/odnoklassniki-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo Odnoklassniki 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Odnoklassniki_2023.svg"
      }
    ]
  },
  {
    "brandKey": "rutube",
    "brandName": "RUTUBE",
    "iconIds": [
      "social:ru-rutube"
    ],
    "eras": [
      {
        "key": "2012",
        "stage": "first",
        "years": "2012–2021",
        "label": "Зелёно-синий Rutube (2012)",
        "url": "/assets/logo-history/rutube-2012.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rutube 2012 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rutube_2012_logo.svg"
      },
      {
        "key": "2021",
        "stage": "old",
        "years": "2021–2022",
        "label": "Новый тёмный RUTUBE",
        "url": "/assets/logo-history/rutube-2021.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rutube logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rutube_logo.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Обновлённый RUTUBE (2022)",
        "url": "/assets/logo-history/rutube-2022-now.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (RuTube 2022.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:RuTube_2022.png"
      }
    ]
  },
  {
    "brandKey": "firefox",
    "brandName": "Firefox",
    "iconIds": [
      "brand:firefox"
    ],
    "eras": [
      {
        "key": "2004",
        "stage": "first",
        "years": "2004–2009",
        "label": "Самая первая огненная лиса",
        "url": "/assets/logo-history/firefox-2004.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mozilla Firefox logo 2004.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mozilla_Firefox_logo_2004.svg"
      },
      {
        "key": "2008-ff3",
        "stage": "old",
        "years": "2008–2011",
        "label": "Эпоха Firefox 3 (2008)",
        "url": "/assets/logo-history/firefox-2008-ff3.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firefox 3 wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firefox_3_wordmark.svg"
      },
      {
        "key": "2013",
        "stage": "old",
        "years": "2013–2017",
        "label": "Глянцевая (2013)",
        "url": "/assets/logo-history/firefox-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mozilla Firefox logo 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mozilla_Firefox_logo_2013.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2019",
        "label": "Firefox Quantum (2017)",
        "url": "/assets/logo-history/firefox-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firefox logo, 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firefox_logo,_2017.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый минималистичный (2019)",
        "url": "/assets/logo-history/firefox-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firefox logo, 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firefox_logo,_2019.svg"
      }
    ]
  },
  {
    "brandKey": "opera",
    "brandName": "Opera",
    "iconIds": [
      "social:eu-opera",
      "social:eu-opera-gx"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2015",
        "label": "Объёмная красная «O»",
        "url": "/assets/logo-history/opera-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Opera O.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Opera_O.svg"
      },
      {
        "key": "2013",
        "stage": "old",
        "years": "2013–2015",
        "label": "Плоская глянцевая O (2013)",
        "url": "/assets/logo-history/opera-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Opera browser logo 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Opera_browser_logo_2013.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новая иконка Opera (2026)",
        "url": "/assets/logo-history/opera-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Opera 2026 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Opera_2026_icon.svg"
      }
    ]
  },
  {
    "brandKey": "ubuntu",
    "brandName": "Ubuntu",
    "iconIds": [
      "eco:eco-ubuntu-color",
      "eco:eco-kubuntu",
      "eco:eco-lubuntu",
      "eco:eco-xubuntu",
      "eco:eco-ubuntu-mate"
    ],
    "eras": [
      {
        "key": "2004",
        "stage": "first",
        "years": "2004–2010",
        "label": "Самый первый логотип Ubuntu (2004)",
        "url": "/assets/logo-history/ubuntu-2004.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Ubuntu for human beings.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ubuntu_for_human_beings.svg"
      },
      {
        "key": "2010",
        "stage": "old",
        "years": "2010–2022",
        "label": "Классический Circle of Friends",
        "url": "/assets/logo-history/ubuntu-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (UbuntuCoF.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:UbuntuCoF.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый оранжевый прямоугольник (2022)",
        "url": "/assets/logo-history/ubuntu-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Ubuntu-logo-2022.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ubuntu-logo-2022.svg"
      }
    ]
  },
  {
    "brandKey": "fedora",
    "brandName": "Fedora",
    "iconIds": [
      "eco:eco-fedora-color"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2021",
        "label": "Первый логотип Fedora",
        "url": "/assets/logo-history/fedora-2005.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Fedora logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fedora_logo.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый редизайн (2021)",
        "url": "/assets/logo-history/fedora-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Fedora logo (2021).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fedora_logo_(2021).svg"
      }
    ]
  },
  {
    "brandKey": "redhat",
    "brandName": "Red Hat (RHEL)",
    "iconIds": [
      "eco:eco-redhat"
    ],
    "eras": [
      {
        "key": "1999",
        "stage": "first",
        "years": "1999–2019",
        "label": "«Shadowman» (1999–2019)",
        "url": "/assets/logo-history/redhat-1999.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Red Hat logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Red_Hat_logo.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новая красная шляпа (2019)",
        "url": "/assets/logo-history/redhat-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Red Hat Logo 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Red_Hat_Logo_2019.svg"
      }
    ]
  },
  {
    "brandKey": "github",
    "brandName": "GitHub",
    "iconIds": [
      "lobe:github",
      "brand:githubactions"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2022",
        "label": "Старый Wordmark (2013)",
        "url": "/assets/logo-history/github-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitHub logo 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitHub_logo_2013.svg",
        "isMono": true
      },
      {
        "key": "2017-desktop",
        "stage": "old",
        "years": "2017–н.в.",
        "label": "Фиолетовый силуэт GitHub Desktop",
        "url": "/assets/logo-history/github-2017-desktop.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Github-desktop-logo-symbol.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Github-desktop-logo-symbol.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый Invertocat",
        "url": "/assets/logo-history/github-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitHub Invertocat Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitHub_Invertocat_Logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "github-copilot",
    "brandName": "GitHub Copilot",
    "iconIds": [
      "lobe:githubcopilot"
    ],
    "eras": [
      {
        "key": "2021",
        "stage": "first",
        "years": "2021–2024",
        "label": "Первый значок Copilot",
        "url": "/assets/logo-history/github-copilot-2021.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitHub Copilot logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitHub_Copilot_logo.svg",
        "isMono": true
      },
      {
        "key": "2025-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Copilot (2025)",
        "url": "/assets/logo-history/github-copilot-2025-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitHub Copilot (2025).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitHub_Copilot_(2025).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "python",
    "brandName": "Python",
    "iconIds": [
      "brand:python"
    ],
    "eras": [
      {
        "key": "1996",
        "stage": "first",
        "years": "1996–2006",
        "label": "Первая иконка 16-бит (1996)",
        "url": "/assets/logo-history/python-1996.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Python Windows interpreter icon 1996–2006.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Python_Windows_interpreter_icon_1996%E2%80%932006.png"
      },
      {
        "key": "2006",
        "stage": "old",
        "years": "2006–2016",
        "label": "Старая иконка интерпретатора",
        "url": "/assets/logo-history/python-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Python Windows interpreter icon 2006–2016.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Python_Windows_interpreter_icon_2006%E2%80%932016.svg"
      },
      {
        "key": "2006-now",
        "stage": "new",
        "years": "2006–н.в.",
        "label": "Актуальные две змеи Python",
        "url": "/assets/logo-history/python-2006-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Python-logo-notext.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Python-logo-notext.svg"
      }
    ]
  },
  {
    "brandKey": "unity",
    "brandName": "Unity",
    "iconIds": [
      "brand:unity"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2021",
        "label": "Старый куб Unity Technologies",
        "url": "/assets/logo-history/unity-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Unity Technologies logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unity_Technologies_logo.svg",
        "isMono": true
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый изометрический куб (2021)",
        "url": "/assets/logo-history/unity-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Unity 2021.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unity_2021.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "vercel",
    "brandName": "Vercel",
    "iconIds": [
      "lobe:vercel"
    ],
    "eras": [
      {
        "key": "2020",
        "stage": "first",
        "years": "2020–2025",
        "label": "Первый логотип Vercel (2020)",
        "url": "/assets/logo-history/vercel-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vercel logo black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vercel_logo_black.svg",
        "isMono": true
      },
      {
        "key": "2025-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Vercel (Geist, 2025)",
        "url": "/assets/logo-history/vercel-2025-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vercel logo 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vercel_logo_2025.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "paypal",
    "brandName": "PayPal",
    "iconIds": [
      "social:us-paypal"
    ],
    "eras": [
      {
        "key": "1999",
        "stage": "first",
        "years": "1999–2007",
        "label": "Старый Wordmark (до 2007)",
        "url": "/assets/logo-history/paypal-1999.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (PayPal logo pre-2014.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:PayPal_logo_pre-2014.svg"
      },
      {
        "key": "2008",
        "stage": "old",
        "years": "2008–2014",
        "label": "Сине-голубой (2008)",
        "url": "/assets/logo-history/paypal-2008.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (PayPal logo 2008.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:PayPal_logo_2008.svg"
      },
      {
        "key": "2014-now",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Новый двойной «P» (2014)",
        "url": "/assets/logo-history/paypal-2014-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (PayPal Logo Icon 2014.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:PayPal_Logo_Icon_2014.svg"
      }
    ]
  },
  {
    "brandKey": "stripe",
    "brandName": "Stripe",
    "iconIds": [
      "brand:stripe"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2016",
        "label": "Старый синий Stripe (2014)",
        "url": "/assets/logo-history/stripe-2014.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Stripe logo, revised 2014.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stripe_logo,_revised_2014.png"
      },
      {
        "key": "2016-now",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Новый индиго Stripe (2016)",
        "url": "/assets/logo-history/stripe-2016-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Stripe Logo, revised 2016.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stripe_Logo,_revised_2016.svg"
      }
    ]
  },
  {
    "brandKey": "steam",
    "brandName": "Steam",
    "iconIds": [
      "brand:steam"
    ],
    "eras": [
      {
        "key": "2002",
        "stage": "first",
        "years": "2002–2016",
        "label": "Самый первый Steam (2002)",
        "url": "/assets/logo-history/steam-2002.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo Steam 2002.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Steam_2002.png"
      },
      {
        "key": "2016-now",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Новый минимализм (2016)",
        "url": "/assets/logo-history/steam-2016-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Steam 2016 logo black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Steam_2016_logo_black.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "playstation",
    "brandName": "PlayStation",
    "iconIds": [
      "brand:playstation"
    ],
    "eras": [
      {
        "key": "1994",
        "stage": "first",
        "years": "1994–2009",
        "label": "Первый Wordmark PS1/PS2",
        "url": "/assets/logo-history/playstation-1994.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (PlayStation wordmark (1994-2009).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:PlayStation_wordmark_(1994-2009).svg",
        "isMono": true
      },
      {
        "key": "1994-col",
        "stage": "new",
        "years": "1994–н.в.",
        "label": "Фирменный цветной символ PS",
        "url": "/assets/logo-history/playstation-1994-col.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Playstation logo colour.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Playstation_logo_colour.svg"
      }
    ]
  },
  {
    "brandKey": "wordpress",
    "brandName": "WordPress",
    "iconIds": [
      "brand:wordpress"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2010",
        "label": "Первый WordPress (2005)",
        "url": "/assets/logo-history/wordpress-2005.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Wordpress-logo 2005.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wordpress-logo_2005.png"
      },
      {
        "key": "2010",
        "stage": "old",
        "years": "2010–2024",
        "label": "Классический синий круг",
        "url": "/assets/logo-history/wordpress-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (WordPress blue logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:WordPress_blue_logo.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый WordPress.com (2024)",
        "url": "/assets/logo-history/wordpress-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (WordPress.com logo (2024).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:WordPress.com_logo_(2024).svg"
      }
    ]
  },
  {
    "brandKey": "airbnb",
    "brandName": "Airbnb",
    "iconIds": [
      "brand:airbnb"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2014",
        "label": "Старый голубой скрипт-логотип",
        "url": "/assets/logo-history/airbnb-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Airbnb Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Airbnb_Logo.svg"
      },
      {
        "key": "2014-now",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Новый символ Bélo (2014)",
        "url": "/assets/logo-history/airbnb-2014-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Airbnb Logo Bélo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Airbnb_Logo_B%C3%A9lo.svg"
      }
    ]
  },
  {
    "brandKey": "duolingo",
    "brandName": "Duolingo",
    "iconIds": [
      "brand:duolingo"
    ],
    "eras": [
      {
        "key": "2016",
        "stage": "first",
        "years": "2016–2019",
        "label": "Старый логотип Duolingo (2016)",
        "url": "/assets/logo-history/duolingo-2016.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Duolingo logo 2016.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Duolingo_logo_2016.png"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый шрифт Feather Bold (2019)",
        "url": "/assets/logo-history/duolingo-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Duolingo logo (2019).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Duolingo_logo_(2019).svg"
      }
    ]
  },
  {
    "brandKey": "google-docs",
    "brandName": "Google Docs",
    "iconIds": [
      "eco:eco-google-docs"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2020",
        "label": "Старый лист с тенью (2014)",
        "url": "/assets/logo-history/google-docs-0-first.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Docs logo (2014-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Docs_logo_(2014-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый Workspace (2020)",
        "url": "/assets/ecosystem-icons/eco-google-docs--default.svg",
        "format": "svg",
        "sourceLabel": "Google Workspace Official",
        "sourceUrl": "https://workspace.google.com/products/docs/"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый градиент Google Docs (2026)",
        "url": "/assets/logo-history/google-docs-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Docs icon (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Docs_icon_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "google-sheets",
    "brandName": "Google Sheets",
    "iconIds": [
      "eco:eco-google-sheets"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2020",
        "label": "Старый лист (2014)",
        "url": "/assets/logo-history/google-sheets-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Sheets logo (2014-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Sheets_logo_(2014-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый Workspace (2020)",
        "url": "/assets/ecosystem-icons/eco-google-sheets--default.svg",
        "format": "svg",
        "sourceLabel": "Google Workspace Official",
        "sourceUrl": "https://workspace.google.com/products/sheets/"
      }
    ]
  },
  {
    "brandKey": "google-slides",
    "brandName": "Google Slides",
    "iconIds": [
      "eco:eco-google-slides"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2020",
        "label": "Старый лист (2014)",
        "url": "/assets/logo-history/google-slides-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Slides logo (2014-2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Slides_logo_(2014-2020).svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый Workspace (2020)",
        "url": "/assets/ecosystem-icons/eco-google-slides--default.svg",
        "format": "svg",
        "sourceLabel": "Google Workspace Official",
        "sourceUrl": "https://workspace.google.com/products/slides/"
      }
    ]
  },
  {
    "brandKey": "google-wallet",
    "brandName": "Google Wallet",
    "iconIds": [
      "eco:eco-google-wallet"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2018",
        "label": "Первый логотип (2011)",
        "url": "/assets/logo-history/google-wallet-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Wallet logo (2011).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Wallet_logo_(2011).svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый кошелёк (2022)",
        "url": "/assets/ecosystem-icons/eco-google-wallet--default.svg",
        "format": "svg",
        "sourceLabel": "Google Official",
        "sourceUrl": "https://wallet.google/"
      }
    ]
  },
  {
    "brandKey": "mailru",
    "brandName": "Mail.ru",
    "iconIds": [
      "social:ru-mailru"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2018",
        "label": "Классический @Mail.ru",
        "url": "/assets/logo-history/mailru-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mail.Ru logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mail.Ru_logo.svg"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый синий Mail.ru (2018)",
        "url": "/assets/logo-history/mailru-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mail.Ru Logo 2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mail.Ru_Logo_2018.svg"
      }
    ]
  },
  {
    "brandKey": "avito",
    "brandName": "Авито",
    "iconIds": [
      "social:ru-avito"
    ],
    "eras": [
      {
        "key": "2007",
        "stage": "first",
        "years": "2007–2019",
        "label": "Первый логотип Avito",
        "url": "/assets/logo-history/avito-2007.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Avito logo1.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Avito_logo1.png"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый 4-круговой Авито",
        "url": "/assets/logo-history/avito-1-new.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Avito logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Avito_logo.png"
      }
    ]
  },
  {
    "brandKey": "linux-mint",
    "brandName": "Linux Mint",
    "iconIds": [
      "eco:eco-linux-mint"
    ],
    "eras": [
      {
        "key": "2007",
        "stage": "first",
        "years": "2007–2021",
        "label": "Объёмный лист (до 2021)",
        "url": "/assets/logo-history/linux-mint-2007.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Linux Mint Logo (until 2021).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Linux_Mint_Logo_(until_2021).svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый плоский круг (2021)",
        "url": "/assets/logo-history/linux-mint-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (New Linux Mint logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:New_Linux_Mint_logo.svg"
      }
    ]
  },
  {
    "brandKey": "kotlin",
    "brandName": "Kotlin",
    "iconIds": [
      "brand:kotlin"
    ],
    "eras": [
      {
        "key": "2016",
        "stage": "first",
        "years": "2016–2021",
        "label": "Сине-оранжевый флаг (2016)",
        "url": "/assets/logo-history/kotlin-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kotlin Icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kotlin_icon_(2016-2021).svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый фиолетово-розовый (2021)",
        "url": "/assets/logo-history/kotlin-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kotlin Icon 2021.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kotlin_icon_(2021-present).svg"
      }
    ]
  },
  {
    "brandKey": "google-gemini",
    "brandName": "Google Gemini (ex-Bard)",
    "iconIds": [
      "lobe:gemini",
      "studio:gemini-neon",
      "lobe:geminicli"
    ],
    "eras": [
      {
        "key": "2023-bard",
        "stage": "first",
        "years": "2023",
        "label": "Самый первый: Google Bard",
        "url": "/assets/logo-history/google-gemini-2023-bard.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Bard logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Bard_logo.svg"
      },
      {
        "key": "2024-sparkle",
        "stage": "old",
        "years": "2024",
        "label": "Искра Gemini Sparkle v2",
        "url": "/assets/logo-history/google-gemini-2024-sparkle.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gemini sparkle v002.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gemini_sparkle_v002.svg"
      },
      {
        "key": "2023-bard-wordmark",
        "stage": "old",
        "years": "2023–2024",
        "label": "Wordmark Google Bard",
        "url": "/assets/logo-history/google-gemini-2023-bard-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Bard wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Bard_wordmark.svg"
      },
      {
        "key": "2024-gemini",
        "stage": "old",
        "years": "2024",
        "label": "Первый логотип Google Gemini",
        "url": "/assets/logo-history/google-gemini-2024-gemini.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Gemini logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Gemini_logo.svg"
      },
      {
        "key": "2025-icon",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новая звезда Gemini (2025)",
        "url": "/assets/logo-history/google-gemini-2025-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Gemini icon 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Gemini_icon_2025.svg"
      },
      {
        "key": "2025-wordmark",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Wordmark Gemini (2025)",
        "url": "/assets/logo-history/google-gemini-2025-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Gemini logo 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Gemini_logo_2025.svg"
      },
      {
        "key": "2024-advanced",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Логотип Gemini Advanced",
        "url": "/assets/logo-history/google-gemini-2024-advanced.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gemini Advanced logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gemini_Advanced_logo.svg"
      }
    ]
  },
  {
    "brandKey": "google-deepmind",
    "brandName": "Google DeepMind",
    "iconIds": [
      "eco:eco-google-deepmind"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2019",
        "label": "Самый первый DeepMind Technologies",
        "url": "/assets/logo-history/google-deepmind-2010.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (DeepMind logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:DeepMind_logo.png"
      },
      {
        "key": "2019",
        "stage": "old",
        "years": "2019–2023",
        "label": "Символ DeepMind (2019)",
        "url": "/assets/logo-history/google-deepmind-2019.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (DeepMind new logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:DeepMind_new_logo.svg",
        "isMono": true
      },
      {
        "key": "2023",
        "stage": "old",
        "years": "2023–2025",
        "label": "Объединённый Google DeepMind",
        "url": "/assets/logo-history/google-deepmind-2023.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Google DeepMind logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_DeepMind_logo.png"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый Google DeepMind (2026)",
        "url": "/assets/logo-history/google-deepmind-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google DeepMind 2026.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_DeepMind_2026.svg"
      }
    ]
  },
  {
    "brandKey": "microsoft-copilot",
    "brandName": "Microsoft Copilot (ex-Bing Chat)",
    "iconIds": [
      "lobe:copilot",
      "lobe:copilotkit"
    ],
    "eras": [
      {
        "key": "2023-bing",
        "stage": "first",
        "years": "2023",
        "label": "Самый первый: Bing Chat AI",
        "url": "/assets/logo-history/microsoft-copilot-2023-bing.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Bing Chat Icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bing_Chat_Icon.svg"
      },
      {
        "key": "2024-mono",
        "stage": "old",
        "years": "2024–н.в.",
        "label": "Монохромный символ M365 Copilot",
        "url": "/assets/logo-history/microsoft-copilot-2024-mono.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft 365 Copilot Icon one-color.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_365_Copilot_Icon_one-color.svg",
        "isMono": true
      },
      {
        "key": "2023-wordmark",
        "stage": "old",
        "years": "2023–2025",
        "label": "Microsoft Copilot Wordmark",
        "url": "/assets/logo-history/microsoft-copilot-2023-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft Copilot wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_Copilot_wordmark.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый символ Copilot",
        "url": "/assets/logo-history/microsoft-copilot-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft-copilot-2026-seeklogo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft-copilot-2026-seeklogo.svg"
      }
    ]
  },
  {
    "brandKey": "claude-ai",
    "brandName": "Claude AI (Anthropic)",
    "iconIds": [
      "lobe:claude",
      "lobe:anthropic",
      "studio:claude-code",
      "studio:claude-glyph",
      "lobe:claudecode"
    ],
    "eras": [
      {
        "key": "2021-anthropic",
        "stage": "first",
        "years": "2021–н.в.",
        "label": "Корпоративный знак Anthropic",
        "url": "/assets/logo-history/claude-ai-2021-anthropic.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Anthropic logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anthropic_logo.svg",
        "isMono": true
      },
      {
        "key": "2024-symbol",
        "stage": "old",
        "years": "2024–н.в.",
        "label": "Символ-искра Claude Starburst",
        "url": "/assets/logo-history/claude-ai-2024-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Claude AI symbol.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Claude_AI_symbol.svg"
      },
      {
        "key": "2024-wordmark",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Полный логотип Claude AI",
        "url": "/assets/logo-history/claude-ai-2024-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Claude AI logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Claude_AI_logo.svg"
      }
    ]
  },
  {
    "brandKey": "replit",
    "brandName": "Replit (ex-Repl.it)",
    "iconIds": [
      "lobe:replit"
    ],
    "eras": [
      {
        "key": "2016",
        "stage": "first",
        "years": "2016–2021",
        "label": "Самый первый логотип Repl.it",
        "url": "/assets/logo-history/replit-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Repl.it logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Repl.it_logo.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый оранжевый Replit",
        "url": "/assets/logo-history/replit-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (New Replit Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:New_Replit_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "meta",
    "brandName": "Meta Platforms & Meta AI",
    "iconIds": [
      "lobe:meta",
      "lobe:metaai",
      "social:us-threads-color"
    ],
    "eras": [
      {
        "key": "2021-meta",
        "stage": "first",
        "years": "2021–н.в.",
        "label": "Первый логотип Meta Platforms",
        "url": "/assets/logo-history/meta-2021-meta.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Meta Platforms Inc. logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meta_Platforms_Inc._logo.svg"
      },
      {
        "key": "2024-ring",
        "stage": "old",
        "years": "2024–2025",
        "label": "Неоновое кольцо Meta AI",
        "url": "/assets/logo-history/meta-2024-ring.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Meta AI Logo (Ring Only).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meta_AI_Logo_(Ring_Only).svg"
      },
      {
        "key": "2026-ai",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Полный логотип Meta AI (2026)",
        "url": "/assets/logo-history/meta-2026-ai.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Meta AI Logo (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meta_AI_Logo_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "huggingface",
    "brandName": "Hugging Face",
    "iconIds": [
      "lobe:huggingface"
    ],
    "eras": [
      {
        "key": "2017-symbol",
        "stage": "first",
        "years": "2017–н.в.",
        "label": "Символ Hugging Face (без текста)",
        "url": "/assets/logo-history/huggingface-2017-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Hf-logo-without-title.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hf-logo-without-title.svg"
      },
      {
        "key": "2020-full",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Полный логотип Hugging Face",
        "url": "/assets/logo-history/huggingface-2020-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Hf-logo-with-title.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hf-logo-with-title.svg"
      }
    ]
  },
  {
    "brandKey": "perplexity",
    "brandName": "Perplexity AI",
    "iconIds": [
      "lobe:perplexity"
    ],
    "eras": [
      {
        "key": "2022-turq",
        "stage": "first",
        "years": "2022–2023",
        "label": "Бирюзовый знак Perplexity",
        "url": "/assets/logo-history/perplexity-2022-turq.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Perplexity AI Turquoise on White.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Perplexity_AI_Turquoise_on_White.png"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый логотип Perplexity AI",
        "url": "/assets/logo-history/perplexity-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Perplexity AI logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Perplexity_AI_logo.svg"
      }
    ]
  },
  {
    "brandKey": "kinopoisk",
    "brandName": "Кинопоиск",
    "iconIds": [
      "social:ru-kinopoisk"
    ],
    "eras": [
      {
        "key": "2003",
        "stage": "first",
        "years": "2003–2021",
        "label": "Классический КиноПоиск",
        "url": "/assets/logo-history/kinopoisk-2003.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kinopoisk-logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kinopoisk-logo.svg"
      },
      {
        "key": "2021-orange",
        "stage": "old",
        "years": "2021–н.в.",
        "label": "Оранжевый редизайн (2021)",
        "url": "/assets/logo-history/kinopoisk-2021-orange.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kinopoisk orange color logo (2021-present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kinopoisk_orange_color_logo_(2021-present).svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый градиентный Кинопоиск",
        "url": "/assets/logo-history/kinopoisk-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kinopoisk colored logo (2021-present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kinopoisk_colored_logo_(2021-present).svg"
      },
      {
        "key": "2021-en",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Латинский вариант Kinopoisk",
        "url": "/assets/logo-history/kinopoisk-2021-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kinopoisk colored logo - Latin script (2021-present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kinopoisk_colored_logo_-_Latin_script_(2021-present).svg"
      },
      {
        "key": "2021-black",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Монохромный логотип Кинопоиска",
        "url": "/assets/logo-history/kinopoisk-2021-black.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kinopoisk black color logo (2021-present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kinopoisk_black_color_logo_(2021-present).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "dzen",
    "brandName": "Дзен (ex-Яндекс.Дзен)",
    "iconIds": [
      "social:ru-dzen"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2021",
        "label": "Самый первый Яндекс.Дзен",
        "url": "/assets/logo-history/dzen-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Zen logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Zen_logo.svg"
      },
      {
        "key": "2019-wordmark",
        "stage": "old",
        "years": "2019–2022",
        "label": "Русский Wordmark Яндекс.Дзен",
        "url": "/assets/logo-history/dzen-2019-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Zen RU wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Zen_RU_wordmark.svg"
      },
      {
        "key": "2021",
        "stage": "old",
        "years": "2021–2022",
        "label": "Редизайн Яндекс.Дзен (2021)",
        "url": "/assets/logo-history/dzen-2021.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Zen logo 2021.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Zen_logo_2021.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новая звезда Дзен (VK)",
        "url": "/assets/logo-history/dzen-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Zen logo 2024.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zen_logo_2024.svg"
      },
      {
        "key": "2023-news",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Знак Дзен Новости",
        "url": "/assets/logo-history/dzen-2023-news.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Zen News icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zen_News_icon.svg"
      }
    ]
  },
  {
    "brandKey": "yumoney",
    "brandName": "ЮMoney / ЮKassa (ex-Яндекс.Деньги)",
    "iconIds": [
      "social:ru-yumoney",
      "social:ru-yukassa"
    ],
    "eras": [
      {
        "key": "2002",
        "stage": "first",
        "years": "2002–2020",
        "label": "Самый первый: Яндекс.Деньги",
        "url": "/assets/logo-history/yumoney-2002.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Логотип Яндекс.Денег.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%9B%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF_%D0%AF%D0%BD%D0%B4%D0%B5%D0%BA%D1%81.%D0%94%D0%B5%D0%BD%D0%B5%D0%B3.svg"
      },
      {
        "key": "2017-kassa",
        "stage": "old",
        "years": "2017–2020",
        "label": "Яндекс.Касса",
        "url": "/assets/logo-history/yumoney-2017-kassa.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandexkassa checkout logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandexkassa_checkout_logo.svg"
      },
      {
        "key": "2020-yumoney",
        "stage": "old",
        "years": "2020–н.в.",
        "label": "Редизайн ЮMoney (2020)",
        "url": "/assets/logo-history/yumoney-2020-yumoney.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (ЮMoney.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%AEMoney.png"
      },
      {
        "key": "2020-yukassa",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый логотип ЮKassa",
        "url": "/assets/logo-history/yumoney-2020-yukassa.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ЮKassa logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%AEKassa_logo.svg"
      }
    ]
  },
  {
    "brandKey": "ozon",
    "brandName": "Ozon",
    "iconIds": [
      "social:ru-ozon",
      "social:ru-ozonbank"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2019",
        "label": "Старый синий ОЗОН",
        "url": "/assets/logo-history/ozon-2014.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (ОЗОН ЛОГО.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%97%D0%9E%D0%9D_%D0%9B%D0%9E%D0%93%D0%9E.png"
      },
      {
        "key": "2019-now",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Актуальный Ozon (2019)",
        "url": "/assets/logo-history/ozon-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Ozon logo clear.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ozon_logo_clear.svg"
      },
      {
        "key": "2022-bank",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый Ozon Банк",
        "url": "/assets/logo-history/ozon-2022-bank.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Ozon Bank Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ozon_Bank_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "alfa-bank",
    "brandName": "Альфа-Банк",
    "iconIds": [
      "social:ru-alfa"
    ],
    "eras": [
      {
        "key": "2006",
        "stage": "first",
        "years": "2006–2019",
        "label": "Классический логотип Альфа-Банка",
        "url": "/assets/logo-history/alfa-bank-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo alfa-bank.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_alfa-bank.svg"
      },
      {
        "key": "2019-ru",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Обновлённый Альфа-Банк (RU)",
        "url": "/assets/logo-history/alfa-bank-2019-ru.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Alfa Bank RU logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Alfa_Bank_RU_logo.svg"
      },
      {
        "key": "2019-a",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Красная буква А с чертой",
        "url": "/assets/logo-history/alfa-bank-2019-a.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Alfa-Bank.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Alfa-Bank.svg"
      }
    ]
  },
  {
    "brandKey": "vtb",
    "brandName": "ВТБ",
    "iconIds": [
      "social:ru-vtb"
    ],
    "eras": [
      {
        "key": "2006",
        "stage": "first",
        "years": "2006–2018",
        "label": "Старый логотип ВТБ с крылом",
        "url": "/assets/logo-history/vtb-2006.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo VTB.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_VTB.png"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый синий ВТБ (3 полосы)",
        "url": "/assets/logo-history/vtb-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VTB Logo 2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VTB_Logo_2018.svg"
      }
    ]
  },
  {
    "brandKey": "kaspersky",
    "brandName": "Лаборатория Касперского",
    "iconIds": [
      "social:ru-kaspersky"
    ],
    "eras": [
      {
        "key": "1997",
        "stage": "first",
        "years": "1997–2019",
        "label": "Старый логотип Kaspersky Lab",
        "url": "/assets/logo-history/kaspersky-1997.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kaspersky Lab logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaspersky_Lab_logo.svg"
      },
      {
        "key": "2012-av",
        "stage": "old",
        "years": "2012–2019",
        "label": "Знак Kaspersky Anti-Virus",
        "url": "/assets/logo-history/kaspersky-2012-av.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kaspersky Anti-Virus logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaspersky_Anti-Virus_logo.svg"
      },
      {
        "key": "2019-icon",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Зелёный шестиугольник K",
        "url": "/assets/logo-history/kaspersky-2019-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kaspersky icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaspersky_icon.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый геометрический Kaspersky",
        "url": "/assets/logo-history/kaspersky-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kaspersky logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaspersky_logo.svg"
      }
    ]
  },
  {
    "brandKey": "2gis",
    "brandName": "2ГИС",
    "iconIds": [
      "social:ru-2gis"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2020",
        "label": "Классический логотип 2ГИС",
        "url": "/assets/logo-history/2gis-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (2GIS logo (Russian).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:2GIS_logo_(Russian).svg"
      },
      {
        "key": "2020-en",
        "stage": "old",
        "years": "2020–н.в.",
        "label": "Международный 2GIS",
        "url": "/assets/logo-history/2gis-2020-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (2GIS logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:2GIS_logo.svg"
      },
      {
        "key": "2020-ru",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый русский 2ГИС",
        "url": "/assets/logo-history/2gis-2020-ru.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (2GIS russian logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:2GIS_russian_logo.svg"
      }
    ]
  },
  {
    "brandKey": "russian-post",
    "brandName": "Почта России",
    "iconIds": [
      "social:ru-russianpost"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2014",
        "label": "Старый герб Почты России",
        "url": "/assets/logo-history/russian-post-2005.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Russian Post logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Russian_Post_logo.png"
      },
      {
        "key": "2019-wordmark",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Новый шрифтовой логотип",
        "url": "/assets/logo-history/russian-post-2019-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Russian Post wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Russian_Post_wordmark.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Синий логотип Почты России",
        "url": "/assets/logo-history/russian-post-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Russian Post.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Russian_Post.svg"
      },
      {
        "key": "2019-en",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Международный Russian Post",
        "url": "/assets/logo-history/russian-post-2019-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Russian Post EN wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Russian_Post_EN_wordmark.svg"
      }
    ]
  },
  {
    "brandKey": "ivi",
    "brandName": "Иви (Ivi)",
    "iconIds": [
      "social:ru-ivi"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2022",
        "label": "Старый логотип ivi.ru",
        "url": "/assets/logo-history/ivi-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo-ivi.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo-ivi.svg"
      },
      {
        "key": "2022-icon",
        "stage": "old",
        "years": "2022–н.в.",
        "label": "Иконка приложения Иви",
        "url": "/assets/logo-history/ivi-2022-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Ivi lcon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ivi_lcon.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый логотип Иви",
        "url": "/assets/logo-history/ivi-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Ivi logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ivi_logo.svg"
      }
    ]
  },
  {
    "brandKey": "gosuslugi",
    "brandName": "Госуслуги",
    "iconIds": [
      "social:ru-gosuslugi"
    ],
    "eras": [
      {
        "key": "2016-ru",
        "stage": "first",
        "years": "2016–н.в.",
        "label": "Основной логотип Госуслуг",
        "url": "/assets/logo-history/gosuslugi-2016-ru.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gosuslugi.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gosuslugi.svg"
      },
      {
        "key": "2016-en",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Англоязычная версия Gosuslugi",
        "url": "/assets/logo-history/gosuslugi-2016-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Gosuslugi English logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gosuslugi_English_logo.svg"
      }
    ]
  },
  {
    "brandKey": "dodo-pizza",
    "brandName": "Додо Пицца",
    "iconIds": [
      "social:ru-dodopizza"
    ],
    "eras": [
      {
        "key": "2011-en",
        "stage": "first",
        "years": "2011–н.в.",
        "label": "Международный Dodo Pizza",
        "url": "/assets/logo-history/dodo-pizza-2011-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dodo Pizza Wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dodo_Pizza_Wordmark.svg"
      },
      {
        "key": "2011-ru",
        "stage": "new",
        "years": "2011–н.в.",
        "label": "Русский логотип Додо Пицца",
        "url": "/assets/logo-history/dodo-pizza-2011-ru.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dodo Pizza Wordmark Russian.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dodo_Pizza_Wordmark_Russian.svg"
      }
    ]
  },
  {
    "brandKey": "1c",
    "brandName": "Фирма «1С»",
    "iconIds": [
      "social:ru-1c"
    ],
    "eras": [
      {
        "key": "1991",
        "stage": "first",
        "years": "1991–2010",
        "label": "Классический логотип «1С»",
        "url": "/assets/logo-history/1c-1991.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Логотип компании «1С».png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%9B%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF_%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D0%B8_%C2%AB1%D0%A1%C2%BB.png"
      },
      {
        "key": "2010-now",
        "stage": "new",
        "years": "2010–н.в.",
        "label": "Векторный логотип 1С",
        "url": "/assets/logo-history/1c-2010-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (1C Company logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1C_Company_logo.svg"
      }
    ]
  },
  {
    "brandKey": "yandex-go",
    "brandName": "Яндекс Go (ex-Яндекс.Такси)",
    "iconIds": [
      "social:ru-yandextaxi"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2020",
        "label": "Самый первый: Яндекс.Такси",
        "url": "/assets/logo-history/yandex-go-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Taxi icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Taxi_icon.svg"
      },
      {
        "key": "2020-icon",
        "stage": "old",
        "years": "2020–н.в.",
        "label": "Квадратная иконка Яндекс Go",
        "url": "/assets/logo-history/yandex-go-2020-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Go icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Go_icon.svg"
      },
      {
        "key": "2017-wordmark",
        "stage": "old",
        "years": "2017–2020",
        "label": "Wordmark Яндекс.Такси",
        "url": "/assets/logo-history/yandex-go-2017-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Taxi RU wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Taxi_RU_wordmark.svg"
      },
      {
        "key": "2020-go",
        "stage": "old",
        "years": "2020–2024",
        "label": "Редизайн Яндекс Go",
        "url": "/assets/logo-history/yandex-go-2020-go.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Go logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Go_logo.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый Яндекс Go (2024)",
        "url": "/assets/logo-history/yandex-go-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Go logo 2024.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Go_logo_2024.svg"
      },
      {
        "key": "2022-taxi-ru",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Комбинированный логотип Яндекс Go Такси",
        "url": "/assets/logo-history/yandex-go-2022-taxi-ru.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Go Taxi RU logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Go_Taxi_RU_logo.svg"
      }
    ]
  },
  {
    "brandKey": "yandex-music",
    "brandName": "Яндекс Музыка",
    "iconIds": [
      "social:ru-yandex-music"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2023",
        "label": "Старая жёлтая нота Яндекс.Музыки",
        "url": "/assets/logo-history/yandex-music-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Music icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Music_icon.svg"
      },
      {
        "key": "2018-wordmark",
        "stage": "old",
        "years": "2018–2023",
        "label": "Старый логотип Яндекс.Музыка",
        "url": "/assets/logo-history/yandex-music-2018-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Music Russian logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Music_Russian_logo.svg"
      },
      {
        "key": "2023-icon",
        "stage": "old",
        "years": "2023–н.в.",
        "label": "Новый импульс-знак (2023)",
        "url": "/assets/logo-history/yandex-music-2023-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Music icon 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Music_icon_2023.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый логотип Яндекс Музыка (2023)",
        "url": "/assets/logo-history/yandex-music-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Music logo 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Music_logo_2023.svg"
      },
      {
        "key": "2023-en",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Международный Yandex Music (2023)",
        "url": "/assets/logo-history/yandex-music-2023-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yandex Music EN logo 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yandex_Music_EN_logo_2023.svg"
      }
    ]
  },
  {
    "brandKey": "tiktok",
    "brandName": "TikTok (ex-Musical.ly)",
    "iconIds": [
      "social:tiktok-color"
    ],
    "eras": [
      {
        "key": "2014-musically",
        "stage": "first",
        "years": "2014–2018",
        "label": "Предшественник: Musical.ly",
        "url": "/assets/logo-history/tiktok-2014-musically.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Musical.ly vector logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Musical.ly_vector_logo.svg"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Актуальный логотип TikTok",
        "url": "/assets/logo-history/tiktok-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TikTok Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TikTok_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "reddit",
    "brandName": "Reddit",
    "iconIds": [
      "social:reddit-color"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2018",
        "label": "Самый первый Snoo (Old Reddit)",
        "url": "/assets/logo-history/reddit-2005.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Reddit Old.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reddit_Old.svg"
      },
      {
        "key": "2018",
        "stage": "old",
        "years": "2018–2023",
        "label": "Оранжевый круг + Wordmark",
        "url": "/assets/logo-history/reddit-2018.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Reddit wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reddit_wordmark.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый 3D Snoo (Pentagram, 2023)",
        "url": "/assets/logo-history/reddit-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Reddit logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reddit_logo.svg"
      }
    ]
  },
  {
    "brandKey": "pinterest",
    "brandName": "Pinterest",
    "iconIds": [
      "social:pinterest-color"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2016",
        "label": "Объёмный глянцевый значок P",
        "url": "/assets/logo-history/pinterest-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Pinterest Shiny Icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinterest_Shiny_Icon.svg"
      },
      {
        "key": "2011-script",
        "stage": "old",
        "years": "2011–2017",
        "label": "Первый каллиграфический Wordmark",
        "url": "/assets/logo-history/pinterest-2011-script.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Pinterest Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinterest_Logo.svg"
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Новый красный круг Pinterest",
        "url": "/assets/logo-history/pinterest-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Pinterest.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinterest.svg"
      },
      {
        "key": "2020-wordmark",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Серый корпоративный Wordmark",
        "url": "/assets/logo-history/pinterest-2020-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Pinterest Logo Grey.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pinterest_Logo_Grey.svg"
      }
    ]
  },
  {
    "brandKey": "vimeo",
    "brandName": "Vimeo",
    "iconIds": [
      "social:vimeo-color"
    ],
    "eras": [
      {
        "key": "2010-block",
        "stage": "first",
        "years": "2010–2019",
        "label": "Квадратная иконка Vimeo",
        "url": "/assets/logo-history/vimeo-2010-block.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vimeo icon block.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vimeo_icon_block.svg"
      },
      {
        "key": "2019-circle",
        "stage": "old",
        "years": "2019–2021",
        "label": "Круглый голубой знак",
        "url": "/assets/logo-history/vimeo-2019-circle.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vimeo circle.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vimeo_circle.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Фирменный Wordmark Vimeo",
        "url": "/assets/logo-history/vimeo-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vimeo Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vimeo_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "dribbble",
    "brandName": "Dribbble",
    "iconIds": [
      "social:dribbble-color"
    ],
    "eras": [
      {
        "key": "2009-script",
        "stage": "first",
        "years": "2009–2023",
        "label": "Классический рукописный скрипт",
        "url": "/assets/logo-history/dribbble-2009-script.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dribbble Text Logo Script.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dribbble_Text_Logo_Script.svg",
        "isMono": true
      },
      {
        "key": "2014-ball",
        "stage": "old",
        "years": "2009–н.в.",
        "label": "Розовый баскетбольный мяч",
        "url": "/assets/logo-history/dribbble-2014-ball.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dribbble logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dribbble_logo.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Обновлённый логотип Dribbble",
        "url": "/assets/logo-history/dribbble-2023-now.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Dribbble logo new.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dribbble_logo_new.png"
      }
    ]
  },
  {
    "brandKey": "zoom",
    "brandName": "Zoom",
    "iconIds": [
      "social:zoom-color"
    ],
    "eras": [
      {
        "key": "2012",
        "stage": "first",
        "years": "2012–2022",
        "label": "Первый логотип Zoom Video",
        "url": "/assets/logo-history/zoom-2012.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Zoom-Logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zoom-Logo.png"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый синий шрифт Zoom (2022)",
        "url": "/assets/logo-history/zoom-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Zoom Logo 2022.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zoom_Logo_2022.svg"
      }
    ]
  },
  {
    "brandKey": "microsoft-teams",
    "brandName": "Microsoft Teams",
    "iconIds": [
      "social:teams-color"
    ],
    "eras": [
      {
        "key": "2017",
        "stage": "first",
        "years": "2017–2019",
        "label": "Первый плоский значок Teams",
        "url": "/assets/logo-history/microsoft-teams-2017.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Microsoft Teams 128x128.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_Teams_128x128.png"
      },
      {
        "key": "2019",
        "stage": "old",
        "years": "2019–2025",
        "label": "Fluent Design Teams (2019)",
        "url": "/assets/logo-history/microsoft-teams-2019.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Microsoft Teams.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_Teams.png"
      },
      {
        "key": "2025-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый 3D Fluent Teams (2025)",
        "url": "/assets/logo-history/microsoft-teams-2025-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Microsoft Office Teams (2025–present).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Microsoft_Office_Teams_(2025%E2%80%93present).svg"
      }
    ]
  },
  {
    "brandKey": "google-meet",
    "brandName": "Google Meet (ex-Hangouts Meet)",
    "iconIds": [
      "social:googlemeet-color"
    ],
    "eras": [
      {
        "key": "2013-hangouts",
        "stage": "first",
        "years": "2013–2017",
        "label": "Предшественник: Google Hangouts",
        "url": "/assets/logo-history/google-meet-2013-hangouts.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Hangouts icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hangouts_icon.svg"
      },
      {
        "key": "2017-meet",
        "stage": "old",
        "years": "2017–2020",
        "label": "Первый Hangouts Meet (2017)",
        "url": "/assets/logo-history/google-meet-2017-meet.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Google Meet (original) app icon.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Meet_(original)_app_icon.png"
      },
      {
        "key": "2020-text",
        "stage": "old",
        "years": "2020–2025",
        "label": "4-цветная камера Google Meet",
        "url": "/assets/logo-history/google-meet-2020-text.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Meet text logo (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Meet_text_logo_(2020).svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новая иконка Google Meet (2026)",
        "url": "/assets/logo-history/google-meet-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Meet icon (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Meet_icon_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "wise",
    "brandName": "Wise (ex-TransferWise)",
    "iconIds": [
      "social:eu-wise"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2021",
        "label": "Голубой флаг (TransferWise / Wise)",
        "url": "/assets/logo-history/wise-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (New Wise (formerly TransferWise) logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:New_Wise_(formerly_TransferWise)_logo.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый зелёно-чёрный Wise (2023)",
        "url": "/assets/logo-history/wise-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Wise Logo 512x124.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wise_Logo_512x124.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "revolut",
    "brandName": "Revolut",
    "iconIds": [
      "social:eu-revolut"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2020",
        "label": "Первый градиентный знак R",
        "url": "/assets/logo-history/revolut-2015.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Revolut1.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Revolut1.png"
      },
      {
        "key": "2020-wordmark",
        "stage": "old",
        "years": "2020–н.в.",
        "label": "Новый строгий Wordmark Revolut",
        "url": "/assets/logo-history/revolut-2020-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Revolut logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Revolut_logo.svg",
        "isMono": true
      },
      {
        "key": "2020-icon",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новая монограмма R",
        "url": "/assets/logo-history/revolut-2020-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Revolut.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Revolut.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "klarna",
    "brandName": "Klarna",
    "iconIds": [
      "social:eu-klarna"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2017",
        "label": "Самый первый синий Klarna",
        "url": "/assets/logo-history/klarna-2011.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Klarna logo blue.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Klarna_logo_blue.png"
      },
      {
        "key": "2019-badge",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Розовый платёжный бейдж Klarna",
        "url": "/assets/logo-history/klarna-2019-badge.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Klarna Payment Badge.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Klarna_Payment_Badge.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый логотип Klarna.",
        "url": "/assets/logo-history/klarna-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Klarna Logo black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Klarna_Logo_black.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "proton-mail",
    "brandName": "Proton Mail (ex-ProtonMail)",
    "iconIds": [
      "social:eu-proton",
      "social:eu-proton-mail",
      "social:eu-proton-vpn",
      "social:eu-proton-drive",
      "social:eu-proton-calendar",
      "social:eu-proton-pass",
      "social:eu-proton-wallet",
      "social:eu-proton-docs",
      "social:eu-proton-meet",
      "social:eu-proton-lumo"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2022",
        "label": "Старый замок-конверт ProtonMail",
        "url": "/assets/logo-history/proton-mail-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ProtonMail icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ProtonMail_icon.svg"
      },
      {
        "key": "2017-wordmark",
        "stage": "old",
        "years": "2017–2022",
        "label": "Старый логотип ProtonMail",
        "url": "/assets/logo-history/proton-mail-2017-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ProtonMail logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ProtonMail_logo.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый фиолетовый Proton Mail",
        "url": "/assets/logo-history/proton-mail-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Proton Mail Logo 01.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Proton_Mail_Logo_01.svg"
      }
    ]
  },
  {
    "brandKey": "dailymotion",
    "brandName": "Dailymotion",
    "iconIds": [
      "social:eu-dailymotion"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2015",
        "label": "Первый логотип с облачком (2009)",
        "url": "/assets/logo-history/dailymotion-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dailymotion logo (2009-2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dailymotion_logo_(2009-2015).svg"
      },
      {
        "key": "2015",
        "stage": "old",
        "years": "2015–2017",
        "label": "Синий плоский (2015)",
        "url": "/assets/logo-history/dailymotion-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dailymotion logo (2015).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dailymotion_logo_(2015).svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2023",
        "label": "Строгий монохромный (2017)",
        "url": "/assets/logo-history/dailymotion-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dailymotion logo (2017).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dailymotion_logo_(2017).svg",
        "isMono": true
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый логотип Dailymotion (2023)",
        "url": "/assets/logo-history/dailymotion-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Dailymotion logo 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dailymotion_logo_2023.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "deezer",
    "brandName": "Deezer",
    "iconIds": [
      "social:eu-deezer"
    ],
    "eras": [
      {
        "key": "2007",
        "stage": "first",
        "years": "2007–2019",
        "label": "Самый первый эквалайзер (2007)",
        "url": "/assets/logo-history/deezer-2007.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Deezer logo 2007.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deezer_logo_2007.svg"
      },
      {
        "key": "2019",
        "stage": "old",
        "years": "2019–2023",
        "label": "Редизайн эквалайзера (2019)",
        "url": "/assets/logo-history/deezer-2019.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Deezer logo 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deezer_logo_2019.svg"
      },
      {
        "key": "2023-heart",
        "stage": "old",
        "years": "2023–н.в.",
        "label": "Новое фиолетовое сердце (2023)",
        "url": "/assets/logo-history/deezer-2023-heart.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Deezer New Icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deezer_New_Icon.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Полный логотип Deezer (2023)",
        "url": "/assets/logo-history/deezer-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Deezer logo, 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deezer_logo,_2023.svg"
      }
    ]
  },
  {
    "brandKey": "tumblr",
    "brandName": "Tumblr",
    "iconIds": [
      "social:us-tumblr"
    ],
    "eras": [
      {
        "key": "2007-icon",
        "stage": "first",
        "years": "2007–2018",
        "label": "Классическая синяя иконка t",
        "url": "/assets/logo-history/tumblr-2007-icon.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Tumblr icon.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tumblr_icon.png"
      },
      {
        "key": "2018-t",
        "stage": "old",
        "years": "2018–н.в.",
        "label": "Отдельная буква t (вектор)",
        "url": "/assets/logo-history/tumblr-2018-t.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tumblr-2.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tumblr-2.svg",
        "isMono": true
      },
      {
        "key": "2018-wordmark",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Актуальный логотип tumblr.",
        "url": "/assets/logo-history/tumblr-2018-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tumblr Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tumblr_Logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "quora",
    "brandName": "Quora",
    "iconIds": [
      "social:us-quora"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2021",
        "label": "Первый логотип Quora (2010)",
        "url": "/assets/logo-history/quora-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Quora logo 2015.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Quora_logo_2015.svg"
      },
      {
        "key": "2015-q",
        "stage": "new",
        "years": "2015–2021",
        "label": "Бордовая буква Q",
        "url": "/assets/logo-history/quora-2015-q.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Quora Q icon 2015.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Quora_Q_icon_2015.svg"
      }
    ]
  },
  {
    "brandKey": "deviantart",
    "brandName": "DeviantArt",
    "iconIds": [
      "social:us-deviantart"
    ],
    "eras": [
      {
        "key": "2000",
        "stage": "first",
        "years": "2000–2014",
        "label": "Самый первый оливковый dA",
        "url": "/assets/logo-history/deviantart-2000.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Deviantart-logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Deviantart-logo.png"
      },
      {
        "key": "2014-mark",
        "stage": "old",
        "years": "2014–н.в.",
        "label": "Новый зелёный символ росчерка",
        "url": "/assets/logo-history/deviantart-2014-mark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (DeviantArt mark green.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:DeviantArt_mark_green.svg"
      },
      {
        "key": "2014-now",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Полный логотип DeviantArt",
        "url": "/assets/logo-history/deviantart-2014-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (DeviantArt Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:DeviantArt_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "imgur",
    "brandName": "Imgur",
    "iconIds": [
      "social:us-imgur"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2014",
        "label": "Самый первый логотип Imgur (2009)",
        "url": "/assets/logo-history/imgur-2009.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Imgur Logo (2009).png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Imgur_Logo_(2009).png"
      },
      {
        "key": "2014",
        "stage": "old",
        "years": "2014–2020",
        "label": "Плоский логотип с зелёной точкой",
        "url": "/assets/logo-history/imgur-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Imgur logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Imgur_logo.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый округлый Imgur (2020)",
        "url": "/assets/logo-history/imgur-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Imgur Logo (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Imgur_Logo_(2020).svg"
      },
      {
        "key": "2020-light",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Светлый логотип Imgur (для тёмного фона)",
        "url": "/assets/logo-history/imgur-2020-light.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Imgur Logo Light.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Imgur_Logo_Light.svg"
      },
      {
        "key": "2020-icon",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Компактная буква i с зелёной точкой",
        "url": "/assets/logo-history/imgur-2020-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Imgur icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Imgur_icon.svg"
      }
    ]
  },
  {
    "brandKey": "kickstarter",
    "brandName": "Kickstarter",
    "iconIds": [
      "social:us-kickstarter"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2017",
        "label": "Первый двухцветный Kickstarter",
        "url": "/assets/logo-history/kickstarter-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kickstarter logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kickstarter_logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2019",
        "label": "Тёмно-зелёный редизайн (2017)",
        "url": "/assets/logo-history/kickstarter-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kickstarter logo 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kickstarter_logo_2017.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый ярко-зелёный (2019)",
        "url": "/assets/logo-history/kickstarter-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kickstarter logo 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kickstarter_logo_2019.svg"
      },
      {
        "key": "2019-k",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Зелёная монограмма K",
        "url": "/assets/logo-history/kickstarter-2019-k.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kickstarter-logo-k-color.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kickstarter-logo-k-color.svg"
      }
    ]
  },
  {
    "brandKey": "yelp",
    "brandName": "Yelp",
    "iconIds": [
      "social:us-yelp"
    ],
    "eras": [
      {
        "key": "2004",
        "stage": "first",
        "years": "2004–2021",
        "label": "Классический Yelp с тенью",
        "url": "/assets/logo-history/yelp-2004.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yelp Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yelp_Logo.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый плоский красный Yelp",
        "url": "/assets/logo-history/yelp-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Yelp.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yelp.svg"
      }
    ]
  },
  {
    "brandKey": "upwork",
    "brandName": "Upwork",
    "iconIds": [
      "social:us-upwork"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2021",
        "label": "Первый зелёный логотип Upwork",
        "url": "/assets/logo-history/upwork-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Upwork-logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upwork-logo.svg"
      },
      {
        "key": "2021",
        "stage": "old",
        "years": "2021–2025",
        "label": "Монохромный Upwork (2021)",
        "url": "/assets/logo-history/upwork-2021.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Upwork-Logo-Black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upwork-Logo-Black.svg",
        "isMono": true
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый логотип Upwork (2026)",
        "url": "/assets/logo-history/upwork-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Upwork logo (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upwork_logo_(2026).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "fiverr",
    "brandName": "Fiverr",
    "iconIds": [
      "social:us-fiverr"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2020",
        "label": "Первый логотип fiverr с кружком",
        "url": "/assets/logo-history/fiverr-2010.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Fiverr logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fiverr_logo.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый строгий fiverr. (2020)",
        "url": "/assets/logo-history/fiverr-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Fiverr Logo 09.2020.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fiverr_Logo_09.2020.svg"
      }
    ]
  },
  {
    "brandKey": "uber",
    "brandName": "Uber",
    "iconIds": [
      "brand:uber"
    ],
    "eras": [
      {
        "key": "2018",
        "stage": "first",
        "years": "2018–н.в.",
        "label": "Основной логотип Uber (Uber Move)",
        "url": "/assets/logo-history/uber-2018.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Uber logo 2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Uber_logo_2018.svg",
        "isMono": true
      },
      {
        "key": "2020-eats",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Экосистема Uber Eats",
        "url": "/assets/logo-history/uber-2020-eats.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Uber Eats 2020 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Uber_Eats_2020_logo.svg"
      }
    ]
  },
  {
    "brandKey": "tinder",
    "brandName": "Tinder",
    "iconIds": [
      "brand:tinder"
    ],
    "eras": [
      {
        "key": "2012",
        "stage": "first",
        "years": "2012–2017",
        "label": "Самый первый оранжевый Tinder",
        "url": "/assets/logo-history/tinder-2012.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo-Tinder.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo-Tinder.svg"
      },
      {
        "key": "2017-icon",
        "stage": "old",
        "years": "2017–2025",
        "label": "Иконка пламени Tinder (2017)",
        "url": "/assets/logo-history/tinder-2017-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TinderIcon-2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TinderIcon-2017.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2025",
        "label": "Градиентный огонь (2017)",
        "url": "/assets/logo-history/tinder-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TinderLogo-2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TinderLogo-2017.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый логотип Tinder (2026)",
        "url": "/assets/logo-history/tinder-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tinder logo (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tinder_logo_(2026).svg"
      },
      {
        "key": "2026-icon",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новая иконка пламени Tinder (2026)",
        "url": "/assets/logo-history/tinder-2026-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tinder icon (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tinder_icon_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "foursquare",
    "brandName": "Foursquare",
    "iconIds": [
      "brand:foursquare"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2014",
        "label": "Самый первый с галочкой и мячом",
        "url": "/assets/logo-history/foursquare-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Foursquare logo (1).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Foursquare_logo_(1).svg"
      },
      {
        "key": "2014",
        "stage": "old",
        "years": "2014–2021",
        "label": "Розовый флажок F",
        "url": "/assets/logo-history/foursquare-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Foursquare logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Foursquare_logo.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый строгий FOURSQUARE",
        "url": "/assets/logo-history/foursquare-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (FOURSQUARE text logo 2021.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:FOURSQUARE_text_logo_2021.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "tripadvisor",
    "brandName": "Tripadvisor",
    "iconIds": [
      "brand:tripadvisor"
    ],
    "eras": [
      {
        "key": "2000",
        "stage": "first",
        "years": "2000–2020",
        "label": "Первая цветная сова TripAdvisor",
        "url": "/assets/logo-history/tripadvisor-2000.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TripAdvisor older Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TripAdvisor_older_Logo.svg"
      },
      {
        "key": "2020-owl",
        "stage": "old",
        "years": "2020–н.в.",
        "label": "Круглый знак совы Ollie",
        "url": "/assets/logo-history/tripadvisor-2020-owl.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tripadvisor-logo-circle-owl-icon-black-green.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tripadvisor-logo-circle-owl-icon-black-green.svg"
      },
      {
        "key": "2020",
        "stage": "old",
        "years": "2020–2025",
        "label": "Зелёный круг Ollie (2020)",
        "url": "/assets/logo-history/tripadvisor-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TripAdvisor Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TripAdvisor_Logo.svg"
      },
      {
        "key": "2025-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый логотип Tripadvisor (2025)",
        "url": "/assets/logo-history/tripadvisor-2025-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tripadvisor 2025 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tripadvisor_2025_Logo.svg"
      },
      {
        "key": "2023-stacked",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Вертикальный логотип Tripadvisor",
        "url": "/assets/logo-history/tripadvisor-2023-stacked.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tripadvisor Logo stacked.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tripadvisor_Logo_stacked.svg"
      }
    ]
  },
  {
    "brandKey": "roblox",
    "brandName": "Roblox",
    "iconIds": [
      "brand:roblox"
    ],
    "eras": [
      {
        "key": "2004",
        "stage": "first",
        "years": "2004–2005",
        "label": "Самый первый логотип (2004)",
        "url": "/assets/logo-history/roblox-2004.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Roblox Logo 2004.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roblox_Logo_2004.svg"
      },
      {
        "key": "2007",
        "stage": "old",
        "years": "2007–2015",
        "label": "Логотип эпохи Roblox 2007",
        "url": "/assets/logo-history/roblox-2007.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Roblox 2007 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roblox_2007_Logo.svg"
      },
      {
        "key": "2006",
        "stage": "old",
        "years": "2006–2017",
        "label": "Красный блочный ROBLOX",
        "url": "/assets/logo-history/roblox-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Roblox 2006 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roblox_2006_Logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2022",
        "label": "Красно-чёрный с наклоном «O»",
        "url": "/assets/logo-history/roblox-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Roblox logo 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roblox_logo_2017.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый геометрический Roblox",
        "url": "/assets/logo-history/roblox-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Roblox Logo Black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roblox_Logo_Black.svg",
        "isMono": true
      },
      {
        "key": "2022-studio",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Синий знак Roblox Studio",
        "url": "/assets/logo-history/roblox-2022-studio.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Roblox Studio logo - 2022.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roblox_Studio_logo_-_2022.svg"
      }
    ]
  },
  {
    "brandKey": "shazam",
    "brandName": "Shazam (Apple)",
    "iconIds": [
      "brand:shazam",
      "eco:eco-shazam"
    ],
    "eras": [
      {
        "key": "2008",
        "stage": "first",
        "years": "2008–2015",
        "label": "Старый глянцевый Shazam",
        "url": "/assets/logo-history/shazam-2008.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Shazam Logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shazam_Logo.png"
      },
      {
        "key": "2015-icon",
        "stage": "old",
        "years": "2015–н.в.",
        "label": "Синий круглый символ S",
        "url": "/assets/logo-history/shazam-2015-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Shazam icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shazam_icon.svg"
      },
      {
        "key": "2015-now",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Полный логотип Shazam",
        "url": "/assets/logo-history/shazam-2015-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Shazam logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shazam_logo.svg"
      },
      {
        "key": "2020-wordmark",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Отдельный текстовый знак Shazam",
        "url": "/assets/logo-history/shazam-2020-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Shazam wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shazam_wordmark.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "tidal",
    "brandName": "TIDAL",
    "iconIds": [
      "brand:tidal"
    ],
    "eras": [
      {
        "key": "2014-icon",
        "stage": "first",
        "years": "2014–н.в.",
        "label": "Четыре ромба TIDAL",
        "url": "/assets/logo-history/tidal-2014-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tidal (service) logo only.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tidal_(service)_logo_only.svg",
        "isMono": true
      },
      {
        "key": "2014-now",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Полный логотип TIDAL",
        "url": "/assets/logo-history/tidal-2014-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tidal (service) logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tidal_(service)_logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "lastfm",
    "brandName": "Last.fm",
    "iconIds": [
      "brand:lastdotfm"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2015",
        "label": "Красная плашка last.fm",
        "url": "/assets/logo-history/lastfm-2005.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo-last.fm.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo-last.fm.svg"
      },
      {
        "key": "2015-now",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Каллиграфический символ as",
        "url": "/assets/logo-history/lastfm-2015-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Last.fm Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Last.fm_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "alibaba",
    "brandName": "Alibaba (阿里巴巴)",
    "iconIds": [
      "social:cn-alibaba",
      "lobe:alibaba",
      "lobe:alibabacloud"
    ],
    "eras": [
      {
        "key": "2000-zh",
        "stage": "first",
        "years": "2000–н.в.",
        "label": "Китайский логотип 阿里巴巴",
        "url": "/assets/logo-history/alibaba-2000-zh.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Alibaba zh logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Alibaba_zh_logo.svg"
      },
      {
        "key": "2000-en",
        "stage": "new",
        "years": "2000–н.в.",
        "label": "Международный Alibaba.com",
        "url": "/assets/logo-history/alibaba-2000-en.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Alibaba en logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Alibaba_en_logo.svg"
      }
    ]
  },
  {
    "brandKey": "tencent",
    "brandName": "Tencent (腾讯)",
    "iconIds": [
      "social:cn-tencent",
      "lobe:tencent",
      "lobe:tencentcloud",
      "social:cn-qq"
    ],
    "eras": [
      {
        "key": "1998",
        "stage": "first",
        "years": "1998–2017",
        "label": "Старый логотип Tencent",
        "url": "/assets/logo-history/tencent-1998.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tencent Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tencent_Logo.svg"
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Новый курсивный Tencent (腾讯)",
        "url": "/assets/logo-history/tencent-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tencent logo 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tencent_logo_2017.svg"
      }
    ]
  },
  {
    "brandKey": "oppo",
    "brandName": "OPPO",
    "iconIds": [
      "social:cn-oppo"
    ],
    "eras": [
      {
        "key": "2004",
        "stage": "first",
        "years": "2004–2019",
        "label": "Старый зелёный логотип OPPO",
        "url": "/assets/logo-history/oppo-2004.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OPPO logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OPPO_logo.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый минималистичный oppo (2019)",
        "url": "/assets/logo-history/oppo-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OPPO LOGO 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OPPO_LOGO_2019.svg"
      }
    ]
  },
  {
    "brandKey": "naver",
    "brandName": "Naver / LINE (LY Corp)",
    "iconIds": [
      "social:asia-naver"
    ],
    "eras": [
      {
        "key": "1999-icon",
        "stage": "first",
        "years": "1999–н.в.",
        "label": "Зелёный квадрат N",
        "url": "/assets/logo-history/naver-1999-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Naver logo initial.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Naver_logo_initial.svg"
      },
      {
        "key": "2018-wordmark",
        "stage": "old",
        "years": "2018–н.в.",
        "label": "Полный логотип NAVER",
        "url": "/assets/logo-history/naver-2018-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Naver Logotype.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Naver_Logotype.svg"
      },
      {
        "key": "2023-ly",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Холдинг LY Corporation (LINE + Yahoo)",
        "url": "/assets/logo-history/naver-2023-ly.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (LY Corp logo en.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:LY_Corp_logo_en.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "google-ads",
    "brandName": "Google Ads (ex-Google AdWords)",
    "iconIds": [
      "eco:eco-google-ads"
    ],
    "eras": [
      {
        "key": "2000-adwords",
        "stage": "first",
        "years": "2000–2013",
        "label": "Самый первый Google AdWords",
        "url": "/assets/logo-history/google-ads-2000-adwords.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo-google-adwords.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo-google-adwords.png"
      },
      {
        "key": "2013-adwords",
        "stage": "old",
        "years": "2013–2018",
        "label": "Крылья Google AdWords",
        "url": "/assets/logo-history/google-ads-2013-adwords.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google AdWords.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_AdWords.svg"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый треугольник Google Ads",
        "url": "/assets/logo-history/google-ads-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Ads icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Ads_icon.svg"
      },
      {
        "key": "2018-full",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Полный логотип Google Ads с текстом",
        "url": "/assets/logo-history/google-ads-2018-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Ads logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Ads_logo.svg"
      }
    ]
  },
  {
    "brandKey": "google-workspace",
    "brandName": "Google Workspace (ex-G Suite)",
    "iconIds": [
      "eco:eco-google-workspace"
    ],
    "eras": [
      {
        "key": "2016-gsuite",
        "stage": "first",
        "years": "2016–2020",
        "label": "Предшественник: G Suite",
        "url": "/assets/logo-history/google-workspace-2016-gsuite.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (G Suite Marketplace.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:G_Suite_Marketplace.png"
      },
      {
        "key": "2020-workspace",
        "stage": "old",
        "years": "2020–2025",
        "label": "Редизайн Google Workspace (2020)",
        "url": "/assets/logo-history/google-workspace-2020-workspace.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Workspace Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Workspace_Logo.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый Wordmark Workspace (2026)",
        "url": "/assets/logo-history/google-workspace-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Workspace wordmark (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Workspace_wordmark_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "google-pay",
    "brandName": "Google Pay (ex-Android Pay)",
    "iconIds": [
      "eco:eco-google-pay"
    ],
    "eras": [
      {
        "key": "2015-androidpay",
        "stage": "first",
        "years": "2015–2018",
        "label": "Самый первый: Android Pay",
        "url": "/assets/logo-history/google-pay-2015-androidpay.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Android Pay logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Android_Pay_logo.svg"
      },
      {
        "key": "2018-icon",
        "stage": "old",
        "years": "2018–2020",
        "label": "Иконка приложения Google Pay (2018)",
        "url": "/assets/logo-history/google-pay-2018-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Pay 2018 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Pay_2018_icon.svg"
      },
      {
        "key": "2018-gpay",
        "stage": "old",
        "years": "2018–2020",
        "label": "Классический G Pay",
        "url": "/assets/logo-history/google-pay-2018-gpay.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Pay Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Pay_Logo.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый символ Google Pay (2020)",
        "url": "/assets/logo-history/google-pay-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Pay Logo (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Pay_Logo_(2020).svg"
      }
    ]
  },
  {
    "brandKey": "google-translate",
    "brandName": "Google Translate",
    "iconIds": [
      "eco:eco-google-translate"
    ],
    "eras": [
      {
        "key": "2010",
        "stage": "first",
        "years": "2010–2016",
        "label": "Старый логотип Переводчика",
        "url": "/assets/logo-history/google-translate-2010.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Google Translate logo (old).png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Translate_logo_(old).png"
      },
      {
        "key": "2016",
        "stage": "old",
        "years": "2016–2025",
        "label": "Плоский сине-серый (2016)",
        "url": "/assets/logo-history/google-translate-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Translate logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Translate_logo.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый Google Translate (2026)",
        "url": "/assets/logo-history/google-translate-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Translate logo (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Translate_logo_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "google-earth",
    "brandName": "Google Earth",
    "iconIds": [
      "eco:eco-google-earth"
    ],
    "eras": [
      {
        "key": "2005",
        "stage": "first",
        "years": "2005–2017",
        "label": "Первый объёмный глобус (2005)",
        "url": "/assets/logo-history/google-earth-2005.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Earth logo 2013.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Earth_logo_2013.svg"
      },
      {
        "key": "2017-full",
        "stage": "old",
        "years": "2017–2025",
        "label": "Полный логотип Google Earth",
        "url": "/assets/logo-history/google-earth-2017-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Earth logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Earth_logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2025",
        "label": "Плоский синий шар (2017)",
        "url": "/assets/logo-history/google-earth-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Earth icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Earth_icon.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Новый Google Earth (2026)",
        "url": "/assets/logo-history/google-earth-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Earth 2026 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Earth_2026_icon.svg"
      }
    ]
  },
  {
    "brandKey": "google-analytics",
    "brandName": "Google Analytics",
    "iconIds": [
      "eco:eco-google-analytics"
    ],
    "eras": [
      {
        "key": "2012",
        "stage": "first",
        "years": "2012–2016",
        "label": "Оранжевый график (2012)",
        "url": "/assets/logo-history/google-analytics-2012.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Google Analytics 2014.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Analytics_2014.png"
      },
      {
        "key": "2016",
        "stage": "old",
        "years": "2016–2020",
        "label": "Плоская воронка (2016)",
        "url": "/assets/logo-history/google-analytics-2016.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Google Analytics 2016.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Analytics_2016.png"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Три столбца GA4 (2020)",
        "url": "/assets/logo-history/google-analytics-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GAnalytics.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GAnalytics.svg"
      }
    ]
  },
  {
    "brandKey": "macos",
    "brandName": "macOS (Mac OS → OS X → macOS)",
    "iconIds": [
      "eco:eco-macos-color"
    ],
    "eras": [
      {
        "key": "1984-classic",
        "stage": "first",
        "years": "1984–2001",
        "label": "Самый первый Finder (Classic Mac OS)",
        "url": "/assets/logo-history/macos-1984-classic.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mac OS-based free icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mac_OS-based_free_icon.svg"
      },
      {
        "key": "2005-tiger",
        "stage": "old",
        "years": "2005–2007",
        "label": "Знак X эпохи Mac OS X Tiger",
        "url": "/assets/logo-history/macos-2005-tiger.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mac OS X Tiger icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mac_OS_X_Tiger_icon.svg"
      },
      {
        "key": "2001-osx",
        "stage": "old",
        "years": "2001–2013",
        "label": "Классический символ Mac OS X",
        "url": "/assets/logo-history/macos-2001-osx.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (The OS X Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_OS_X_Logo.svg"
      },
      {
        "key": "2015-elcapitan",
        "stage": "old",
        "years": "2015–2016",
        "label": "Последний логотип OS X",
        "url": "/assets/logo-history/macos-2015-elcapitan.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OS X El Capitan logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OS_X_El_Capitan_logo.svg"
      },
      {
        "key": "2017-macos",
        "stage": "old",
        "years": "2017–2023",
        "label": "Переименование в macOS",
        "url": "/assets/logo-history/macos-2017-macos.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MacOS logo (2017).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MacOS_logo_(2017).svg",
        "isMono": true
      },
      {
        "key": "2024-sequoia",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Современный macOS Sequoia / Tahoe",
        "url": "/assets/logo-history/macos-2024-sequoia.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MacOS Sequoia Logo 2024.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MacOS_Sequoia_Logo_2024.svg",
        "isMono": true
      },
      {
        "key": "2020-bigsur",
        "stage": "old",
        "years": "2020–2021",
        "label": "Логотип macOS Big Sur",
        "url": "/assets/logo-history/macos-2020-bigsur.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MacOS Big Sur wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MacOS_Big_Sur_wordmark.svg",
        "isMono": true
      },
      {
        "key": "2025-tahoe",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Логотип macOS Tahoe (2025)",
        "url": "/assets/logo-history/macos-2025-tahoe.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MacOS Tahoe Logo 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MacOS_Tahoe_Logo_2025.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "ios",
    "brandName": "iOS (Apple)",
    "iconIds": [
      "eco:eco-ios-color",
      "brand:ios"
    ],
    "eras": [
      {
        "key": "2013-ios7",
        "stage": "first",
        "years": "2013–2017",
        "label": "Тонкий геометрический логотип iOS 7",
        "url": "/assets/logo-history/ios-2013-ios7.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (IOS logo (2013).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:IOS_logo_(2013).svg",
        "isMono": true
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Актуальный логотип Apple iOS (SF)",
        "url": "/assets/logo-history/ios-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple iOS new.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_iOS_new.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "app-store",
    "brandName": "Apple App Store",
    "iconIds": [
      "eco:eco-app-store"
    ],
    "eras": [
      {
        "key": "2008",
        "stage": "first",
        "years": "2008–2017",
        "label": "Карандаш, кисть и линейка в круге",
        "url": "/assets/logo-history/app-store-2008.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (App Store (OS X).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:App_Store_(OS_X).svg"
      },
      {
        "key": "2014-flat",
        "stage": "old",
        "years": "2014–2017",
        "label": "Плоский круг App Store (iOS 8–10)",
        "url": "/assets/logo-history/app-store-2014-flat.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (App Store logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:App_Store_logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2024",
        "label": "Скруглённые палочки (iOS 11)",
        "url": "/assets/logo-history/app-store-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (App Store (iOS).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:App_Store_(iOS).svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Обновлённый App Store (iOS 18)",
        "url": "/assets/logo-history/app-store-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (App Store (iOS, 2024).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:App_Store_(iOS,_2024).svg"
      }
    ]
  },
  {
    "brandKey": "apple-music",
    "brandName": "Apple Music (ex-iTunes)",
    "iconIds": [
      "eco:eco-apple-music-color"
    ],
    "eras": [
      {
        "key": "2003-itunes",
        "stage": "first",
        "years": "2003–2015",
        "label": "Предшественник: iTunes Store",
        "url": "/assets/logo-history/apple-music-2003-itunes.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ITunes Store logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ITunes_Store_logo.svg"
      },
      {
        "key": "2015-music",
        "stage": "old",
        "years": "2015–2020",
        "label": "Первый логотип Apple Music",
        "url": "/assets/logo-history/apple-music-2015-music.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (AppleMusic 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:AppleMusic_2019.svg",
        "isMono": true
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Красная нота Apple Music",
        "url": "/assets/logo-history/apple-music-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple Music logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_Music_logo.svg"
      },
      {
        "key": "2026-full",
        "stage": "new",
        "years": "2026–н.в.",
        "label": "Полный логотип Apple Music (2026)",
        "url": "/assets/logo-history/apple-music-2026-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Apple Music Logo (2026).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Apple_Music_Logo_(2026).svg"
      }
    ]
  },
  {
    "brandKey": "kali-linux",
    "brandName": "Kali Linux (ex-BackTrack)",
    "iconIds": [
      "eco:eco-kali-color"
    ],
    "eras": [
      {
        "key": "2006-backtrack",
        "stage": "first",
        "years": "2006–2013",
        "label": "Предшественник: BackTrack Linux",
        "url": "/assets/logo-history/kali-linux-2006-backtrack.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Backtrack logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Backtrack_logo.png"
      },
      {
        "key": "2013-dragon",
        "stage": "old",
        "years": "2013–н.в.",
        "label": "Дракон Kali Linux",
        "url": "/assets/logo-history/kali-linux-2013-dragon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kali-dragon-icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kali-dragon-icon.svg"
      },
      {
        "key": "2015-wordmark",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Полный логотип Kali Linux",
        "url": "/assets/logo-history/kali-linux-2015-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kali Linux 2.0 wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kali_Linux_2.0_wordmark.svg"
      }
    ]
  },
  {
    "brandKey": "opensuse",
    "brandName": "openSUSE",
    "iconIds": [
      "eco:eco-opensuse"
    ],
    "eras": [
      {
        "key": "2005-button",
        "stage": "first",
        "years": "2005–2015",
        "label": "Глянцевая кнопка хамелеона Geeko",
        "url": "/assets/logo-history/opensuse-2005-button.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenSUSE Geeko button.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Geeko_button.svg"
      },
      {
        "key": "2015-now",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Плоский логотип openSUSE",
        "url": "/assets/logo-history/opensuse-2015-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenSUSE Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Logo.svg"
      },
      {
        "key": "2016-leap",
        "stage": "old",
        "years": "2016–н.в.",
        "label": "Зелёный куб openSUSE Leap",
        "url": "/assets/logo-history/opensuse-2016-leap.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenSUSE Leap green logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Leap_green_logo.svg"
      },
      {
        "key": "2016-tumbleweed",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Символ бесконечности Tumbleweed",
        "url": "/assets/logo-history/opensuse-2016-tumbleweed.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OpenSUSE Tumbleweed green logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Tumbleweed_green_logo.svg"
      }
    ]
  },
  {
    "brandKey": "centos",
    "brandName": "CentOS",
    "iconIds": [
      "eco:eco-centos"
    ],
    "eras": [
      {
        "key": "2004",
        "stage": "first",
        "years": "2004–2020",
        "label": "Классический 4-цветный квадрат",
        "url": "/assets/logo-history/centos-2004.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (CentOS color logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:CentOS_color_logo.svg"
      },
      {
        "key": "2010-symbol",
        "stage": "old",
        "years": "2010–2020",
        "label": "Графический символ CentOS без текста",
        "url": "/assets/logo-history/centos-2010-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (CentOS Graphical Symbol.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:CentOS_Graphical_Symbol.svg"
      },
      {
        "key": "2020",
        "stage": "old",
        "years": "2020–2022",
        "label": "Обновлённый CentOS Linux (2020)",
        "url": "/assets/logo-history/centos-2020.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (CentOS Linux color logo (2020).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:CentOS_Linux_color_logo_(2020).svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый CentOS Stream (2022)",
        "url": "/assets/logo-history/centos-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Centos-logo-2022.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Centos-logo-2022.svg"
      },
      {
        "key": "2022-light",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Светлый логотип CentOS (для тёмного фона)",
        "url": "/assets/logo-history/centos-2022-light.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Centos-logo-light.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Centos-logo-light.svg"
      }
    ]
  },
  {
    "brandKey": "kde",
    "brandName": "KDE Plasma",
    "iconIds": [
      "eco:eco-kde-plasma"
    ],
    "eras": [
      {
        "key": "2000-kde2",
        "stage": "first",
        "years": "2000–2008",
        "label": "Классическая шестерёнка KDE 2/3",
        "url": "/assets/logo-history/kde-2000-kde2.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (KDE 2 logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:KDE_2_logo.svg"
      },
      {
        "key": "2008-oxygen",
        "stage": "old",
        "years": "2008–2014",
        "label": "Глянцевый KDE 4 Oxygen",
        "url": "/assets/logo-history/kde-2008-oxygen.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (KDE Oxygen logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:KDE_Oxygen_logo.svg"
      },
      {
        "key": "2014-now",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Плоский логотип KDE Plasma",
        "url": "/assets/logo-history/kde-2014-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (KDE logo (2).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:KDE_logo_(2).svg"
      }
    ]
  },
  {
    "brandKey": "brave",
    "brandName": "Brave Browser",
    "iconIds": [
      "lobe:brave"
    ],
    "eras": [
      {
        "key": "2016",
        "stage": "first",
        "years": "2016–2024",
        "label": "Первый полигональный лев Brave",
        "url": "/assets/logo-history/brave-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Brave lion icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brave_lion_icon.svg"
      },
      {
        "key": "2019-bat",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Треугольник Basic Attention Token (BAT)",
        "url": "/assets/logo-history/brave-2019-bat.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Brave Basic Attention Token (BAT) Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brave_Basic_Attention_Token_(BAT)_Logo.svg"
      },
      {
        "key": "2024-now",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый плоский логотип Brave (2024)",
        "url": "/assets/logo-history/brave-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Brave Logo (2024).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brave_Logo_(2024).svg"
      },
      {
        "key": "2024-dark",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Логотип Brave для тёмного фона",
        "url": "/assets/logo-history/brave-2024-dark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Brave Logo (Dark).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brave_Logo_(Dark).svg"
      }
    ]
  },
  {
    "brandKey": "docker",
    "brandName": "Docker",
    "iconIds": [
      "brand:docker"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2017",
        "label": "Первый кит Moby Dock с контуром",
        "url": "/assets/logo-history/docker-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Docker (container engine) logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Docker_(container_engine)_logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2025",
        "label": "Плоский голубой Docker (2017)",
        "url": "/assets/logo-history/docker-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Docker Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Docker_Logo.svg"
      },
      {
        "key": "2026-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый ярко-синий Docker",
        "url": "/assets/logo-history/docker-2026-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Docker logo 2026.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Docker_logo_2026.svg"
      }
    ]
  },
  {
    "brandKey": "gitlab",
    "brandName": "GitLab",
    "iconIds": [
      "brand:gitlab"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2022",
        "label": "Первый полигональный Тануки",
        "url": "/assets/logo-history/gitlab-2015.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitLab logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitLab_logo.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый скруглённый GitLab (2022)",
        "url": "/assets/logo-history/gitlab-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitLab logo (2).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitLab_logo_(2).svg"
      },
      {
        "key": "2022-dark",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Светлый Wordmark GitLab (для тёмного фона)",
        "url": "/assets/logo-history/gitlab-2022-dark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitLab logo light-on-dark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitLab_logo_light-on-dark.svg"
      },
      {
        "key": "2025-mcp",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Знак GitLab MCP Server",
        "url": "/assets/logo-history/gitlab-2025-mcp.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GitLab MCP Server logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GitLab_MCP_Server_logo.svg"
      }
    ]
  },
  {
    "brandKey": "godot",
    "brandName": "Godot Engine",
    "iconIds": [
      "brand:godotengine"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2017",
        "label": "Самый первый логотип Godot",
        "url": "/assets/logo-history/godot-2014.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Godot logo original horizontal.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Godot_logo_original_horizontal.svg"
      },
      {
        "key": "2014-vertical",
        "stage": "old",
        "years": "2014–2017",
        "label": "Вертикальный первый логотип Godot",
        "url": "/assets/logo-history/godot-2014-vertical.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Godot logo original vertical.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Godot_logo_original_vertical.svg"
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Новый робот Godot (Андреа Калабрезе)",
        "url": "/assets/logo-history/godot-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Godot logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Godot_logo.svg"
      },
      {
        "key": "2017-horizontal",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Горизонтальный логотип Godot Engine",
        "url": "/assets/logo-history/godot-2017-horizontal.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Godot logo reimagined horizontal.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Godot_logo_reimagined_horizontal.svg"
      }
    ]
  },
  {
    "brandKey": "unreal-engine",
    "brandName": "Unreal Engine",
    "iconIds": [
      "brand:unrealengine"
    ],
    "eras": [
      {
        "key": "2014-ue4",
        "stage": "first",
        "years": "2014–2022",
        "label": "Логотип эпохи Unreal Engine 4",
        "url": "/assets/logo-history/unreal-engine-2014-ue4.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Unreal Engine 4 logo and wordmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unreal_Engine_4_logo_and_wordmark.svg",
        "isMono": true
      },
      {
        "key": "2014-u",
        "stage": "old",
        "years": "2014–2022",
        "label": "Круглый символ U (Unreal Engine)",
        "url": "/assets/logo-history/unreal-engine-2014-u.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Unreal Engine Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unreal_Engine_Logo.svg",
        "isMono": true
      },
      {
        "key": "2022-ue5",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Новый шрифт Unreal Engine 5",
        "url": "/assets/logo-history/unreal-engine-2022-ue5.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Unreal Engine Logo (new typeface).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unreal_Engine_Logo_(new_typeface).svg",
        "isMono": true
      },
      {
        "key": "2022-horiz",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Горизонтальный логотип Unreal Engine 5",
        "url": "/assets/logo-history/unreal-engine-2022-horiz.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Unreal Engine horizontal logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unreal_Engine_horizontal_logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "autodesk",
    "brandName": "Autodesk",
    "iconIds": [
      "brand:autodesk"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2021",
        "label": "Цветная лента-оригами Autodesk",
        "url": "/assets/logo-history/autodesk-2013.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Autodesk Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Autodesk_Logo.svg"
      },
      {
        "key": "2021-a",
        "stage": "old",
        "years": "2021–н.в.",
        "label": "Геометрический символ A",
        "url": "/assets/logo-history/autodesk-2021-a.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Autodesk Logo A only.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Autodesk_Logo_A_only.svg",
        "isMono": true
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый логотип Autodesk (2021)",
        "url": "/assets/logo-history/autodesk-2021-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Autodesk Logo 2021.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Autodesk_Logo_2021.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "1password",
    "brandName": "1Password",
    "iconIds": [
      "brand:1password"
    ],
    "eras": [
      {
        "key": "2018-icon",
        "stage": "first",
        "years": "2018–2023",
        "label": "Круглый замок-скважина 1Password",
        "url": "/assets/logo-history/1password-2018-icon.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (1Password icon.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1Password_icon.png"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый синий логотип 1Password (2023)",
        "url": "/assets/logo-history/1password-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (1Password wordmark blue 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1Password_wordmark_blue_2023.svg"
      },
      {
        "key": "2023-light",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Светлый логотип 1Password (для тёмного фона)",
        "url": "/assets/logo-history/1password-2023-light.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (1Password wordmark light 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1Password_wordmark_light_2023.svg"
      },
      {
        "key": "2023-mono",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Монохромный логотип 1Password",
        "url": "/assets/logo-history/1password-2023-mono.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (1Password wordmark greyscale 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1Password_wordmark_greyscale_2023.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "bitwarden",
    "brandName": "Bitwarden",
    "iconIds": [
      "brand:bitwarden"
    ],
    "eras": [
      {
        "key": "2018",
        "stage": "first",
        "years": "2018–2022",
        "label": "Старый логотип Bitwarden (2018)",
        "url": "/assets/logo-history/bitwarden-2018.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Bitwarden Logo 2018.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bitwarden_Logo_2018.png"
      },
      {
        "key": "2022-shield",
        "stage": "old",
        "years": "2022–н.в.",
        "label": "Обновлённый щит Bitwarden",
        "url": "/assets/logo-history/bitwarden-2022-shield.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Bitwarden 2022 Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bitwarden_2022_Logo.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Горизонтальный логотип Bitwarden",
        "url": "/assets/logo-history/bitwarden-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Bitwarden Logo Horizontal Blue.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bitwarden_Logo_Horizontal_Blue.svg"
      }
    ]
  },
  {
    "brandKey": "angular",
    "brandName": "Angular (AngularJS → Angular)",
    "iconIds": [
      "brand:angular"
    ],
    "eras": [
      {
        "key": "2010-angularjs",
        "stage": "first",
        "years": "2010–2016",
        "label": "Самый первый щит AngularJS 1.x",
        "url": "/assets/logo-history/angular-2010-angularjs.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (AngularJS logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:AngularJS_logo.svg"
      },
      {
        "key": "2016-full",
        "stage": "old",
        "years": "2016–2023",
        "label": "Красный щит Angular (крупный)",
        "url": "/assets/logo-history/angular-2016-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Angular Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angular_Logo.svg"
      },
      {
        "key": "2016-angular2",
        "stage": "old",
        "years": "2016–2023",
        "label": "Красный щит Angular 2–16",
        "url": "/assets/logo-history/angular-2016-angular2.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Angular-new-logo-small.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angular-new-logo-small.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый градиентный Angular 17+",
        "url": "/assets/logo-history/angular-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Angular logo (2023).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angular_logo_(2023).svg"
      },
      {
        "key": "2023-icon",
        "stage": "old",
        "years": "2023–н.в.",
        "label": "Новый градиентный символ A (2023)",
        "url": "/assets/logo-history/angular-2023-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Angular icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angular_icon.svg"
      },
      {
        "key": "2023-lockup",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Горизонтальный Lockup Angular 17+",
        "url": "/assets/logo-history/angular-2023-lockup.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Angular lockup.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angular_lockup.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "nodejs",
    "brandName": "Node.js",
    "iconIds": [
      "brand:nodedotjs"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2015",
        "label": "Самый первый угловатый Node.js",
        "url": "/assets/logo-history/nodejs-2009.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (NodeJS.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:NodeJS.png"
      },
      {
        "key": "2015-now",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Актуальный шестиугольный Node.js",
        "url": "/assets/logo-history/nodejs-2015-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Node.js logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Node.js_logo.svg"
      },
      {
        "key": "2015-dark",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Логотип Node.js для тёмного фона",
        "url": "/assets/logo-history/nodejs-2015-dark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Node.js logo light-on-dark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Node.js_logo_light-on-dark.svg"
      }
    ]
  },
  {
    "brandKey": "typescript",
    "brandName": "TypeScript",
    "iconIds": [
      "brand:typescript"
    ],
    "eras": [
      {
        "key": "2012",
        "stage": "first",
        "years": "2012–2020",
        "label": "Первый квадрат TS с острыми углами",
        "url": "/assets/logo-history/typescript-2012.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TypeScript Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TypeScript_Logo.svg"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Новый скруглённый TypeScript (2020)",
        "url": "/assets/logo-history/typescript-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Typescript logo 2020.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Typescript_logo_2020.svg"
      }
    ]
  },
  {
    "brandKey": "redis",
    "brandName": "Redis",
    "iconIds": [
      "brand:redis"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2015",
        "label": "Первый тёмно-красный логотип Redis",
        "url": "/assets/logo-history/redis-2009.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo-redis (old).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo-redis_(old).svg"
      },
      {
        "key": "2015-now",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Новый куб из звёзд и фигур Redis",
        "url": "/assets/logo-history/redis-2015-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Redis logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Redis_logo.svg"
      }
    ]
  },
  {
    "brandKey": "firebase",
    "brandName": "Google Firebase",
    "iconIds": [
      "brand:firebase",
      "modern:svgl-firebase-studio"
    ],
    "eras": [
      {
        "key": "2016",
        "stage": "first",
        "years": "2016–2024",
        "label": "Жёлто-оранжевое пламя Firebase",
        "url": "/assets/logo-history/firebase-2016.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firebase Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firebase_Logo.svg"
      },
      {
        "key": "2016-icon",
        "stage": "old",
        "years": "2016–2024",
        "label": "Иконка пламени Firebase без текста",
        "url": "/assets/logo-history/firebase-2016-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firebase icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firebase_icon.svg"
      },
      {
        "key": "2024-now",
        "stage": "old",
        "years": "2024–н.в.",
        "label": "Новый контурный знак Firebase (2024)",
        "url": "/assets/logo-history/firebase-2024-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firebase Logo (No wordmark) (2024-).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firebase_Logo_(No_wordmark)_(2024-).svg"
      },
      {
        "key": "2025-studio",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый Firebase Studio (2025)",
        "url": "/assets/logo-history/firebase-2025-studio.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Firebase Studio logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Firebase_Studio_logo.svg"
      },
      {
        "key": "2024-wordmark",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Полный логотип Firebase (2024)",
        "url": "/assets/logo-history/firebase-2024-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (New Firebase logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:New_Firebase_logo.svg"
      }
    ]
  },
  {
    "brandKey": "shopify",
    "brandName": "Shopify",
    "iconIds": [
      "brand:shopify"
    ],
    "eras": [
      {
        "key": "2006",
        "stage": "first",
        "years": "2006–2018",
        "label": "Классическая сумка Shopify с точками",
        "url": "/assets/logo-history/shopify-2006.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Shopify logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shopify_logo.svg"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый плоский логотип Shopify (2018)",
        "url": "/assets/logo-history/shopify-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Shopify logo 2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shopify_logo_2018.svg"
      }
    ]
  },
  {
    "brandKey": "jira",
    "brandName": "Atlassian Jira",
    "iconIds": [
      "brand:jira"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2017",
        "label": "Самый первый логотип JIRA",
        "url": "/assets/logo-history/jira-2011.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (JIRA.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:JIRA.png"
      },
      {
        "key": "2017-now",
        "stage": "new",
        "years": "2017–н.в.",
        "label": "Синие шевроны Atlassian Jira",
        "url": "/assets/logo-history/jira-2017-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Jira (Software) logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jira_(Software)_logo.svg"
      },
      {
        "key": "2018-software",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Полный логотип Jira Software",
        "url": "/assets/logo-history/jira-2018-software.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Jira Software Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jira_Software_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "trello",
    "brandName": "Trello",
    "iconIds": [
      "brand:trello"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2021",
        "label": "Классический курсивный Trello",
        "url": "/assets/logo-history/trello-2011.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Trello-logo-blue.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Trello-logo-blue.svg"
      },
      {
        "key": "2021-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый строгий логотип Atlassian Trello",
        "url": "/assets/logo-history/trello-2021-now.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Trello logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Trello_logo.png"
      }
    ]
  },
  {
    "brandKey": "zendesk",
    "brandName": "Zendesk",
    "iconIds": [
      "brand:zendesk"
    ],
    "eras": [
      {
        "key": "2007",
        "stage": "first",
        "years": "2007–2016",
        "label": "Старый лотос-будда Zendesk",
        "url": "/assets/logo-history/zendesk-2007.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Zendesk primary logo espresso.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zendesk_primary_logo_espresso.svg"
      },
      {
        "key": "2016-now",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Геометрическая буква Z из полукругов",
        "url": "/assets/logo-history/zendesk-2016-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Zendesk logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zendesk_logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "arm",
    "brandName": "Arm Holdings",
    "iconIds": [
      "brand:arm"
    ],
    "eras": [
      {
        "key": "1990",
        "stage": "first",
        "years": "1990–2017",
        "label": "Классический бирюзовый заглавный ARM",
        "url": "/assets/logo-history/arm-1990.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ARM Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ARM_Logo.svg"
      },
      {
        "key": "2017",
        "stage": "old",
        "years": "2017–2025",
        "label": "Строчный логотип arm (2017)",
        "url": "/assets/logo-history/arm-2017.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Arm logo 2017.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arm_logo_2017.svg"
      },
      {
        "key": "2025-now",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Новый заглавный ARM (май 2025)",
        "url": "/assets/logo-history/arm-2025-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Arm logo 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arm_logo_2025.svg",
        "isMono": true
      },
      {
        "key": "2025-dark",
        "stage": "new",
        "years": "2025–н.в.",
        "label": "Белый логотип ARM на тёмном фоне (2025)",
        "url": "/assets/logo-history/arm-2025-dark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ARM logo light text May 2025.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ARM_logo_light_text_May_2025.svg"
      }
    ]
  },
  {
    "brandKey": "qualcomm",
    "brandName": "Qualcomm",
    "iconIds": [
      "brand:qualcomm"
    ],
    "eras": [
      {
        "key": "1985",
        "stage": "first",
        "years": "1985–2018",
        "label": "Самый первый с молнией в букве W",
        "url": "/assets/logo-history/qualcomm-1985.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Qualcomm Logo pre-2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Qualcomm_Logo_pre-2018.svg"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый синий логотип Qualcomm",
        "url": "/assets/logo-history/qualcomm-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Qualcomm-Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Qualcomm-Logo.svg"
      }
    ]
  },
  {
    "brandKey": "vscode",
    "brandName": "VS Code / VSCodium",
    "iconIds": [
      "brand:vscodium"
    ],
    "eras": [
      {
        "key": "2015-010",
        "stage": "first",
        "years": "2015–2017",
        "label": "Самая первая иконка VS Code 0.10",
        "url": "/assets/logo-history/vscode-2015-010.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Visual Studio Code 0.10.1 icon.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Visual_Studio_Code_0.10.1_icon.png"
      },
      {
        "key": "2017-117",
        "stage": "old",
        "years": "2017",
        "label": "Переходная синяя лента (1.17)",
        "url": "/assets/logo-history/vscode-2017-117.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Visual Studio Code 1.17 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Visual_Studio_Code_1.17_icon.svg"
      },
      {
        "key": "2017-118",
        "stage": "old",
        "years": "2017–2019",
        "label": "Оранжевая лента VS Code 1.18",
        "url": "/assets/logo-history/vscode-2017-118.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Visual Studio Code 1.18 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Visual_Studio_Code_1.18_icon.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Актуальный синий знак VS Code 1.35+",
        "url": "/assets/logo-history/vscode-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Visual Studio Code 1.35 icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Visual_Studio_Code_1.35_icon.svg"
      }
    ]
  },
  {
    "brandKey": "debian",
    "brandName": "Debian Linux",
    "iconIds": [
      "eco:eco-debian-color"
    ],
    "eras": [
      {
        "key": "1999-swirl",
        "stage": "first",
        "years": "1999–н.в.",
        "label": "Классическая спираль OpenLogo",
        "url": "/assets/logo-history/debian-1999-swirl.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Debian-OpenLogo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Debian-OpenLogo.svg"
      },
      {
        "key": "2016-v2",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Обновлённый вектор Debian V2",
        "url": "/assets/logo-history/debian-2016-v2.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Openlogo-debianV2.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Openlogo-debianV2.svg"
      }
    ]
  },
  {
    "brandKey": "arch-linux",
    "brandName": "Arch Linux",
    "iconIds": [
      "eco:eco-arch-color"
    ],
    "eras": [
      {
        "key": "2007-crystal",
        "stage": "first",
        "years": "2007–н.в.",
        "label": "Символ-стрела Arch Crystal",
        "url": "/assets/logo-history/arch-linux-2007-crystal.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Arch Linux \"Crystal\" icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arch_Linux_%22Crystal%22_icon.svg"
      },
      {
        "key": "2007-wordmark",
        "stage": "new",
        "years": "2007–н.в.",
        "label": "Полный логотип Arch Linux",
        "url": "/assets/logo-history/arch-linux-2007-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Arch Linux logo with light text.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arch_Linux_logo_with_light_text.svg"
      }
    ]
  },
  {
    "brandKey": "gnome",
    "brandName": "GNOME Desktop",
    "iconIds": [
      "eco:eco-gnome"
    ],
    "eras": [
      {
        "key": "2018-web",
        "stage": "first",
        "years": "2018–2020",
        "label": "Иконка эпохи GNOME 3 (2018)",
        "url": "/assets/logo-history/gnome-2018-web.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GNOME Web logo--2018.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GNOME_Web_logo--2018.svg"
      },
      {
        "key": "2019-cal",
        "stage": "old",
        "years": "2019–2022",
        "label": "Стиль иконок GNOME 3.32 (2019)",
        "url": "/assets/logo-history/gnome-2019-cal.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GNOME Calendar icon 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GNOME_Calendar_icon_2019.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Новый стиль GNOME 45+ (libadwaita)",
        "url": "/assets/logo-history/gnome-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (GNOME Calendar icon 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:GNOME_Calendar_icon_2023.svg"
      }
    ]
  },
  {
    "brandKey": "freebsd",
    "brandName": "FreeBSD",
    "iconIds": [
      "eco:eco-freebsd"
    ],
    "eras": [
      {
        "key": "1995-banner",
        "stage": "first",
        "years": "1995–2005",
        "label": "Ретро-знак Powered by FreeBSD",
        "url": "/assets/logo-history/freebsd-1995-banner.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Powered By FreeBSD 88x31 banner.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Powered_By_FreeBSD_88x31_banner.svg"
      },
      {
        "key": "2005-foundation",
        "stage": "old",
        "years": "2005–н.в.",
        "label": "Знак FreeBSD Foundation",
        "url": "/assets/logo-history/freebsd-2005-foundation.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (FreeBSD Foundation logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:FreeBSD_Foundation_logo.svg"
      },
      {
        "key": "2005-wordmark",
        "stage": "new",
        "years": "2005–н.в.",
        "label": "Официальный логотип FreeBSD (Антон Гурал)",
        "url": "/assets/logo-history/freebsd-2005-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (FreeBSD textlogo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:FreeBSD_textlogo.svg"
      }
    ]
  },
  {
    "brandKey": "jetbrains",
    "brandName": "JetBrains & IntelliJ",
    "iconIds": [
      "brand:jetbrains",
      "brand:intellijidea",
      "brand:pycharm",
      "brand:webstorm",
      "brand:phpstorm",
      "brand:goland",
      "brand:clion",
      "brand:rider",
      "brand:datagrip"
    ],
    "eras": [
      {
        "key": "2000-academy",
        "stage": "first",
        "years": "2016–2022",
        "label": "Геометрический знак JetBrains Academy",
        "url": "/assets/logo-history/jetbrains-2000-academy.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo of JetBrains Academy.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_of_JetBrains_Academy.svg"
      },
      {
        "key": "2016-company",
        "stage": "old",
        "years": "2016–2024",
        "label": "Чёрный квадрат с белой чертой JB",
        "url": "/assets/logo-history/jetbrains-2016-company.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (JetBrains company logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:JetBrains_company_logo.svg"
      },
      {
        "key": "2024-intellij",
        "stage": "old",
        "years": "2024–н.в.",
        "label": "Новый знак IntelliJ IDEA",
        "url": "/assets/logo-history/jetbrains-2024-intellij.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (JetBrains IntelliJ IDEA Product Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:JetBrains_IntelliJ_IDEA_Product_Logo.svg"
      },
      {
        "key": "2024-ai",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый знак JetBrains AI Assistant",
        "url": "/assets/logo-history/jetbrains-2024-ai.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (JetBrains AI Assistant Product Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:JetBrains_AI_Assistant_Product_Logo.svg"
      },
      {
        "key": "2024-pycharm",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый знак JetBrains PyCharm",
        "url": "/assets/logo-history/jetbrains-2024-pycharm.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (JetBrains PyCharm Product Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:JetBrains_PyCharm_Product_Logo.svg"
      },
      {
        "key": "2024-webstorm",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый знак JetBrains WebStorm",
        "url": "/assets/logo-history/jetbrains-2024-webstorm.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (JetBrains WebStorm Product Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:JetBrains_WebStorm_Product_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "kubernetes",
    "brandName": "Kubernetes (K8s)",
    "iconIds": [
      "brand:kubernetes"
    ],
    "eras": [
      {
        "key": "2014-wheel",
        "stage": "first",
        "years": "2014–н.в.",
        "label": "Семиспицевый штурвал Kubernetes",
        "url": "/assets/logo-history/kubernetes-2014-wheel.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kubernetes logo without workmark.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kubernetes_logo_without_workmark.svg"
      },
      {
        "key": "2015-full",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Полный логотип Kubernetes с текстом",
        "url": "/assets/logo-history/kubernetes-2015-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Kubernetes logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kubernetes_logo.svg"
      }
    ]
  },
  {
    "brandKey": "golang",
    "brandName": "Go (Golang)",
    "iconIds": [
      "brand:go"
    ],
    "eras": [
      {
        "key": "2018-blue",
        "stage": "first",
        "years": "2018–н.в.",
        "label": "Основной голубой логотип GO",
        "url": "/assets/logo-history/golang-2018-blue.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Go Logo Blue.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Go_Logo_Blue.svg"
      },
      {
        "key": "2018-yellow",
        "stage": "old",
        "years": "2018–н.в.",
        "label": "Фирменный жёлтый вариант GO",
        "url": "/assets/logo-history/golang-2018-yellow.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Go Logo Yellow.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Go_Logo_Yellow.svg"
      },
      {
        "key": "2018-fuchsia",
        "stage": "old",
        "years": "2018–н.в.",
        "label": "Фирменный фуксия-вариант GO",
        "url": "/assets/logo-history/golang-2018-fuchsia.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Go Logo Fuchsia.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Go_Logo_Fuchsia.svg"
      },
      {
        "key": "2018-black",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Монохромный знак GO",
        "url": "/assets/logo-history/golang-2018-black.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Go Logo Black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Go_Logo_Black.svg",
        "isMono": true
      },
      {
        "key": "2018-white",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Белый логотип GO (для тёмного фона)",
        "url": "/assets/logo-history/golang-2018-white.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Go Logo White.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Go_Logo_White.svg"
      }
    ]
  },
  {
    "brandKey": "rust",
    "brandName": "Rust",
    "iconIds": [
      "brand:rust"
    ],
    "eras": [
      {
        "key": "2011-gear",
        "stage": "first",
        "years": "2011–н.в.",
        "label": "Шестерёнка без буквы R (Gear Only)",
        "url": "/assets/logo-history/rust-2011-gear.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rust Programming Language Logo Gear only.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rust_Programming_Language_Logo_Gear_only.svg",
        "isMono": true
      },
      {
        "key": "2011-full",
        "stage": "old",
        "years": "2011–н.в.",
        "label": "Классическая шестерёнка Rust",
        "url": "/assets/logo-history/rust-2011-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rust programming language black logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rust_programming_language_black_logo.svg",
        "isMono": true
      },
      {
        "key": "2021-linux",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Логотип Rust for Linux",
        "url": "/assets/logo-history/rust-2021-linux.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rust for Linux logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rust_for_Linux_logo.svg"
      }
    ]
  },
  {
    "brandKey": "php",
    "brandName": "PHP",
    "iconIds": [
      "brand:php"
    ],
    "eras": [
      {
        "key": "1998-oval",
        "stage": "first",
        "years": "1998–н.в.",
        "label": "Классический синий овал PHP",
        "url": "/assets/logo-history/php-1998-oval.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (PHP-logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:PHP-logo.svg"
      },
      {
        "key": "2012-text",
        "stage": "old",
        "years": "2012–н.в.",
        "label": "Контурный текст php (без овала)",
        "url": "/assets/logo-history/php-2012-text.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (PHP Logo, text only.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:PHP_Logo,_text_only.svg",
        "isMono": true
      },
      {
        "key": "2021-foundation",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Логотип The PHP Foundation",
        "url": "/assets/logo-history/php-2021-foundation.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (The PHP Foundation Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_PHP_Foundation_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "mongodb",
    "brandName": "MongoDB",
    "iconIds": [
      "brand:mongodb"
    ],
    "eras": [
      {
        "key": "2009-icon",
        "stage": "first",
        "years": "2009–н.в.",
        "label": "Зелёный лист MongoDB",
        "url": "/assets/logo-history/mongodb-2009-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mongodb-icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mongodb-icon.svg"
      },
      {
        "key": "2015-ar21",
        "stage": "old",
        "years": "2015–2019",
        "label": "Горизонтальный логотип MongoDB",
        "url": "/assets/logo-history/mongodb-2015-ar21.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Mongodb-ar21.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mongodb-ar21.svg"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Актуальный логотип MongoDB",
        "url": "/assets/logo-history/mongodb-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (MongoDB Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MongoDB_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "postgresql",
    "brandName": "PostgreSQL",
    "iconIds": [
      "brand:postgresql"
    ],
    "eras": [
      {
        "key": "1996-png",
        "stage": "first",
        "years": "1996–2008",
        "label": "Ранний растровый слон Slonik",
        "url": "/assets/logo-history/postgresql-1996-png.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo PostgreSQL.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_PostgreSQL.png"
      },
      {
        "key": "2008-svg",
        "stage": "new",
        "years": "2008–н.в.",
        "label": "Официальный векторный слон PostgreSQL",
        "url": "/assets/logo-history/postgresql-2008-svg.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Postgresql elephant.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Postgresql_elephant.svg"
      }
    ]
  },
  {
    "brandKey": "react",
    "brandName": "React",
    "iconIds": [
      "brand:react"
    ],
    "eras": [
      {
        "key": "2013-atom",
        "stage": "first",
        "years": "2013–2023",
        "label": "Классический голубой атом React",
        "url": "/assets/logo-history/react-2013-atom.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (React-icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:React-icon.svg"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2023–н.в.",
        "label": "Обновлённый вектор React.dev",
        "url": "/assets/logo-history/react-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (React Logo SVG.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:React_Logo_SVG.svg"
      }
    ]
  },
  {
    "brandKey": "blender",
    "brandName": "Blender 3D",
    "iconIds": [
      "brand:blender"
    ],
    "eras": [
      {
        "key": "2003-symbol",
        "stage": "first",
        "years": "2003–н.в.",
        "label": "Оранжево-синий знак Blender",
        "url": "/assets/logo-history/blender-2003-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Blender logo no text.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Blender_logo_no_text.svg"
      },
      {
        "key": "2015-full",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Полный логотип Blender с текстом",
        "url": "/assets/logo-history/blender-2015-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo Blender.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Blender.svg"
      }
    ]
  },
  {
    "brandKey": "vlc",
    "brandName": "VLC media player",
    "iconIds": [
      "brand:vlcmediaplayer"
    ],
    "eras": [
      {
        "key": "2006-vista",
        "stage": "first",
        "years": "2006–2013",
        "label": "Ранний дорожный конус VLC",
        "url": "/assets/logo-history/vlc-2006-vista.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VLC icon (vista-inspirate icon theme).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VLC_icon_(vista-inspirate_icon_theme).svg"
      },
      {
        "key": "2013-cone",
        "stage": "old",
        "years": "2013–2021",
        "label": "Классический 3D-конус VLC",
        "url": "/assets/logo-history/vlc-2013-cone.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VLC Icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VLC_Icon.svg"
      },
      {
        "key": "2021-app",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Современная иконка приложения VLC",
        "url": "/assets/logo-history/vlc-2021-app.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VLC Media Player – Vlc app icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VLC_Media_Player_%E2%80%93_Vlc_app_icon.svg"
      }
    ]
  },
  {
    "brandKey": "tensorflow",
    "brandName": "TensorFlow (Google)",
    "iconIds": [
      "eco:eco-tensorflow-color",
      "brand:tensorflow"
    ],
    "eras": [
      {
        "key": "2015-icon",
        "stage": "first",
        "years": "2015–2019",
        "label": "Первая изометрическая буква T/F",
        "url": "/assets/logo-history/tensorflow-2015-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tensorflow logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tensorflow_logo.svg"
      },
      {
        "key": "2019-symbol",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Обновлённый символ TensorFlow",
        "url": "/assets/logo-history/tensorflow-2019-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TensorFlowLogo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TensorFlowLogo.svg"
      },
      {
        "key": "2019-full",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Полный логотип TensorFlow",
        "url": "/assets/logo-history/tensorflow-2019-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (TensorFlow logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:TensorFlow_logo.svg"
      }
    ]
  },
  {
    "brandKey": "flutter",
    "brandName": "Flutter (Google)",
    "iconIds": [
      "eco:eco-flutter-color",
      "brand:flutter"
    ],
    "eras": [
      {
        "key": "2018-symbol",
        "stage": "first",
        "years": "2018–н.в.",
        "label": "Голубой символ-оригами Flutter",
        "url": "/assets/logo-history/flutter-2018-symbol.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google-flutter-logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google-flutter-logo.svg"
      },
      {
        "key": "2019-full",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Полный логотип Flutter с текстом",
        "url": "/assets/logo-history/flutter-2019-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Flutter logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flutter_logo.svg"
      }
    ]
  },
  {
    "brandKey": "icloud",
    "brandName": "Apple iCloud",
    "iconIds": [
      "eco:eco-icloud"
    ],
    "eras": [
      {
        "key": "2011",
        "stage": "first",
        "years": "2011–2014",
        "label": "Первое металлическое облако iCloud",
        "url": "/assets/logo-history/icloud-2011.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Icloud logo.PNG)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Icloud_logo.PNG"
      },
      {
        "key": "2014-now",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Современное голубое облако iCloud",
        "url": "/assets/logo-history/icloud-2014-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (ICloud logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ICloud_logo.svg"
      }
    ]
  },
  {
    "brandKey": "siri",
    "brandName": "Apple Siri",
    "iconIds": [
      "eco:eco-siri"
    ],
    "eras": [
      {
        "key": "2024-color",
        "stage": "first",
        "years": "2017–2024",
        "label": "Цветная сфера Siri (iOS)",
        "url": "/assets/logo-history/siri-2024-color.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo Apple Siri iOS 2024.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Apple_Siri_iOS_2024.svg"
      },
      {
        "key": "2024-apple-int",
        "stage": "new",
        "years": "2024–н.в.",
        "label": "Новый контур Siri (Apple Intelligence)",
        "url": "/assets/logo-history/siri-2024-apple-int.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Logo Apple iOS Siri 2024 black.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Apple_iOS_Siri_2024_black.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "soundcloud",
    "brandName": "SoundCloud",
    "iconIds": [
      "social:eu-soundcloud"
    ],
    "eras": [
      {
        "key": "2008-cloud",
        "stage": "first",
        "years": "2008–2014",
        "label": "Объёмное оранжевое облако с текстом",
        "url": "/assets/logo-history/soundcloud-2008-cloud.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Soundcloud logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Soundcloud_logo.png"
      },
      {
        "key": "2014-flat",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Плоская волна-облако SoundCloud",
        "url": "/assets/logo-history/soundcloud-2014-flat.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Soundcloud logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Soundcloud_logo.svg"
      }
    ]
  },
  {
    "brandKey": "flickr",
    "brandName": "Flickr",
    "iconIds": [
      "social:us-flickr"
    ],
    "eras": [
      {
        "key": "2004-dots",
        "stage": "first",
        "years": "2004–2022",
        "label": "Две точки Flickr (синяя и розовая)",
        "url": "/assets/logo-history/flickr-2004-dots.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Flickr logo - SuperTinyIcons.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flickr_logo_-_SuperTinyIcons.svg"
      },
      {
        "key": "2022-foundation",
        "stage": "old",
        "years": "2022–н.в.",
        "label": "Компактный знак Flickr Foundation",
        "url": "/assets/logo-history/flickr-2022-foundation.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Flickr Foundation Colour Logo, Compact Version.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flickr_Foundation_Colour_Logo,_Compact_Version.svg"
      },
      {
        "key": "2022-now",
        "stage": "new",
        "years": "2022–н.в.",
        "label": "Полный логотип Flickr Foundation",
        "url": "/assets/logo-history/flickr-2022-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Flickr Foundation SVG footer logo (2022).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flickr_Foundation_SVG_footer_logo_(2022).svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "strava",
    "brandName": "Strava",
    "iconIds": [
      "social:us-strava"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2016",
        "label": "Первый логотип Strava",
        "url": "/assets/logo-history/strava-2009.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo Strava.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_Strava.png"
      },
      {
        "key": "2016-now",
        "stage": "new",
        "years": "2016–н.в.",
        "label": "Актуальный геометрический Strava",
        "url": "/assets/logo-history/strava-2016-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Strava Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Strava_Logo.svg"
      }
    ]
  },
  {
    "brandKey": "tutanota",
    "brandName": "Tuta (ex-Tutanota)",
    "iconIds": [
      "social:eu-tuta"
    ],
    "eras": [
      {
        "key": "2014",
        "stage": "first",
        "years": "2014–2019",
        "label": "Самый первый щит-письмо Tutanota",
        "url": "/assets/logo-history/tutanota-2014.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Tutanota-logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tutanota-logo.png"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый бордовый переключатель Tuta",
        "url": "/assets/logo-history/tutanota-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tutanota logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tutanota_logo.svg"
      }
    ]
  },
  {
    "brandKey": "rakuten",
    "brandName": "Rakuten (楽天)",
    "iconIds": [
      "social:asia-rakuten"
    ],
    "eras": [
      {
        "key": "2018-wordmark",
        "stage": "first",
        "years": "2018–н.в.",
        "label": "Основной логотип Rakuten с чертой",
        "url": "/assets/logo-history/rakuten-2018-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rakuten logo 2.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rakuten_logo_2.svg"
      },
      {
        "key": "2019-viki",
        "stage": "old",
        "years": "2019–н.в.",
        "label": "Экосистема Rakuten Viki",
        "url": "/assets/logo-history/rakuten-2019-viki.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rakuten Viki Logo 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rakuten_Viki_Logo_2019.svg"
      },
      {
        "key": "2019-kobo",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Экосистема Rakuten Kobo",
        "url": "/assets/logo-history/rakuten-2019-kobo.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Rakuten Kobo Logo 2019.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rakuten_Kobo_Logo_2019.svg"
      }
    ]
  },
  {
    "brandKey": "bilibili",
    "brandName": "Bilibili (哔哩哔哩)",
    "iconIds": [
      "social:cn-bilibili"
    ],
    "eras": [
      {
        "key": "2015-gaming",
        "stage": "first",
        "years": "2015–2021",
        "label": "Телевизор-талисман Bilibili",
        "url": "/assets/logo-history/bilibili-2015-gaming.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Bilibili Gaming logo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bilibili_Gaming_logo.png"
      },
      {
        "key": "2023-now",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Новый голубой логотип Bilibili",
        "url": "/assets/logo-history/bilibili-2023-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Bilibili 2023.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bilibili_2023.svg"
      }
    ]
  },
  {
    "brandKey": "vivo",
    "brandName": "vivo",
    "iconIds": [
      "social:cn-vivo"
    ],
    "eras": [
      {
        "key": "2009",
        "stage": "first",
        "years": "2009–2019",
        "label": "Старый логотип vivo",
        "url": "/assets/logo-history/vivo-2009.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo-vivo.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo-vivo.png"
      },
      {
        "key": "2019-now",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Новый ярко-синий логотип vivo (2019)",
        "url": "/assets/logo-history/vivo-2019-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vivo (China) logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vivo_(China)_logo.svg"
      }
    ]
  },
  {
    "brandKey": "oneplus",
    "brandName": "OnePlus",
    "iconIds": [
      "social:cn-oneplus"
    ],
    "eras": [
      {
        "key": "2013",
        "stage": "first",
        "years": "2013–2020",
        "label": "Первый красный квадрат 1+ OnePlus",
        "url": "/assets/logo-history/oneplus-2013.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Logo entreprise OnePlus.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Logo_entreprise_OnePlus.png"
      },
      {
        "key": "2020-now",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Обновлённый шрифт OnePlus",
        "url": "/assets/logo-history/oneplus-2020-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (OnePlus 3T logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:OnePlus_3T_logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "google-news",
    "brandName": "Google News",
    "iconIds": [
      "eco:eco-google-news"
    ],
    "eras": [
      {
        "key": "2013-newsstand",
        "stage": "first",
        "years": "2013–2018",
        "label": "Предшественник: Google Play Пресса",
        "url": "/assets/logo-history/google-news-2013-newsstand.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google Play Newsstand Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_Play_Newsstand_Logo.svg"
      },
      {
        "key": "2015-news",
        "stage": "old",
        "years": "2015–2018",
        "label": "Классический синий Google News",
        "url": "/assets/logo-history/google-news-2015-news.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google News Logo (2015-2018).svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_News_Logo_(2015-2018).svg"
      },
      {
        "key": "2018-now",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Новый 4-цветный Google News",
        "url": "/assets/logo-history/google-news-2018-now.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Google News icon.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Google_News_icon.svg"
      }
    ]
  },
  {
    "brandKey": "swift",
    "brandName": "Apple Swift",
    "iconIds": [
      "eco:eco-swift-color",
      "brand:swift"
    ],
    "eras": [
      {
        "key": "2014-bird",
        "stage": "first",
        "years": "2014–н.в.",
        "label": "Оранжевый символ ласточки Swift",
        "url": "/assets/logo-history/swift-2014-bird.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Swift logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Swift_logo.svg"
      },
      {
        "key": "2014-wordmark",
        "stage": "new",
        "years": "2014–н.в.",
        "label": "Полный логотип Swift с текстом",
        "url": "/assets/logo-history/swift-2014-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Swift logo with light text.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Swift_logo_with_light_text.svg"
      }
    ]
  },
  {
    "brandKey": "linux-tux",
    "brandName": "Linux (Tux)",
    "iconIds": [
      "eco:eco-linux-tux",
      "brand:linux"
    ],
    "eras": [
      {
        "key": "1996-tux",
        "stage": "first",
        "years": "1996–н.в.",
        "label": "Самый первый пингвин Tux (Ларри Юинг)",
        "url": "/assets/logo-history/linux-tux-1996-tux.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tux.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tux.svg"
      },
      {
        "key": "2010-flat",
        "stage": "old",
        "years": "2010–н.в.",
        "label": "Векторный редизайн Tux",
        "url": "/assets/logo-history/linux-tux-2010-flat.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tux Redesign.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tux_Redesign.svg"
      },
      {
        "key": "2015-circle",
        "stage": "new",
        "years": "2015–н.в.",
        "label": "Круглая эмблема Linux Tux",
        "url": "/assets/logo-history/linux-tux-2015-circle.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Linux tux circle logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Linux_tux_circle_logo.svg"
      }
    ]
  },
  {
    "brandKey": "tor",
    "brandName": "Tor Browser / Tor Project",
    "iconIds": [
      "brand:torbrowser"
    ],
    "eras": [
      {
        "key": "2011-shaded",
        "stage": "first",
        "years": "2011–2017",
        "label": "Объёмный логотип луковицы Tor",
        "url": "/assets/logo-history/tor-2011-shaded.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tor-logo-2011-shaded.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tor-logo-2011-shaded.svg"
      },
      {
        "key": "2017-flat",
        "stage": "old",
        "years": "2017–н.в.",
        "label": "Плоский логотип Tor Project",
        "url": "/assets/logo-history/tor-2017-flat.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tor-logo-2011-flat.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tor-logo-2011-flat.svg"
      },
      {
        "key": "2019-icon",
        "stage": "new",
        "years": "2019–н.в.",
        "label": "Фиолетовый круг Tor Browser",
        "url": "/assets/logo-history/tor-2019-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Tor Icon Flat.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tor_Icon_Flat.svg"
      }
    ]
  },
  {
    "brandKey": "vivaldi",
    "brandName": "Vivaldi Browser",
    "iconIds": [
      "social:eu-vivaldi",
      "brand:vivaldi"
    ],
    "eras": [
      {
        "key": "2015",
        "stage": "first",
        "years": "2015–2018",
        "label": "Самая первая квадратная иконка (2015)",
        "url": "/assets/logo-history/vivaldi-2015.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Vivaldi browser logo 2015.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vivaldi_browser_logo_2015.png"
      },
      {
        "key": "2018-icon",
        "stage": "old",
        "years": "2018–н.в.",
        "label": "Круглый знак Vivaldi",
        "url": "/assets/logo-history/vivaldi-2018-icon.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vivaldi web browser logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vivaldi_web_browser_logo.svg"
      },
      {
        "key": "2018-full",
        "stage": "new",
        "years": "2018–н.в.",
        "label": "Полный логотип Vivaldi Technologies",
        "url": "/assets/logo-history/vivaldi-2018-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Vivaldi-technologies-logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vivaldi-technologies-logo.svg"
      }
    ]
  },
  {
    "brandKey": "behance",
    "brandName": "Behance (Adobe)",
    "iconIds": [
      "social:behance-color"
    ],
    "eras": [
      {
        "key": "2012-tile",
        "stage": "first",
        "years": "2012–2020",
        "label": "Классическая синяя плитка Bē",
        "url": "/assets/logo-history/behance-2012-tile.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (Behance-icon.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Behance-icon.png"
      },
      {
        "key": "2020-wordmark",
        "stage": "new",
        "years": "2020–н.в.",
        "label": "Полный логотип Bēhance",
        "url": "/assets/logo-history/behance-2020-wordmark.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (Behance logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Behance_logo.svg",
        "isMono": true
      }
    ]
  },
  {
    "brandKey": "vk-music",
    "brandName": "VK Музыка",
    "iconIds": [
      "social:ru-vkmusic"
    ],
    "eras": [
      {
        "key": "2021-icon",
        "stage": "first",
        "years": "2021–н.в.",
        "label": "Иконка приложения VK Музыка",
        "url": "/assets/logo-history/vk-music-2021-icon.png",
        "format": "png",
        "sourceLabel": "Wikimedia Commons (VK Музыка.png)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VK_%D0%9C%D1%83%D0%B7%D1%8B%D0%BA%D0%B0.png"
      },
      {
        "key": "2021-full",
        "stage": "new",
        "years": "2021–н.в.",
        "label": "Полный логотип VK Музыка",
        "url": "/assets/logo-history/vk-music-2021-full.svg",
        "format": "svg",
        "sourceLabel": "Wikimedia Commons (VK Music Full Logo.svg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:VK_Music_Full_Logo.svg"
      }
    ]
  }
];

/** The historical SVG/PNG files are served under the deployment base. */
export const LOGO_HISTORY_TIMELINES: BrandLogoTimeline[] = LOGO_HISTORY_TIMELINES_RAW.map(
  (timeline) => ({
    ...timeline,
    eras: timeline.eras.map((era) => ({ ...era, url: assetUrl(era.url) })),
  }),
);

/** Historical files are served under the deployment base. */
export const LOGO_HISTORY_BY_ICON_ID: ReadonlyMap<string, BrandLogoTimeline> = (() => {
  const map = new Map<string, BrandLogoTimeline>();
  for (const timeline of LOGO_HISTORY_TIMELINES) {
    for (const id of timeline.iconIds) {
      map.set(id, timeline);
    }
  }
  return map;
})();

export const TOTAL_LOGO_HISTORY_ERAS: number = LOGO_HISTORY_TIMELINES.reduce(
  (sum, item) => sum + item.eras.length,
  0
);

export function getStageLabelRu(stage: LogoEraStage): string {
  if (stage === 'first') return 'Самый первый';
  if (stage === 'old') return 'Старый';
  return 'Новый';
}

export function resolveIconLogoHistory(item: {
  id: string;
  source: string;
  title: string;
}): IconHistoryResolution {
  const timeline = LOGO_HISTORY_BY_ICON_ID.get(item.id) ?? null;
  if (timeline) {
    return {
      status: 'multi-era',
      timeline,
      reason: `Подтверждена эволюция логотипа (${timeline.eras.length} версий: от самого первого до актуального) по архиву Wikimedia Commons.`,
    };
  }
  if (item.source === 'lucide' || item.source === 'studio') {
    return {
      status: 'non-brand-glyph',
      timeline: null,
      reason: 'UI-глиф lucide-react или 3D-ассет студии — не корпоративный бренд с историей редизайнов логотипа.',
    };
  }
  return {
    status: 'single-era-brand',
    timeline: null,
    reason: 'Подтверждённые исторические версии (самый первый / старые логотипы) в Wikimedia Commons не найдены — отображается актуальный официальный вариант, выдуманные ретро-версии не создаются.',
  };
}
