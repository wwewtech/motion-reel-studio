// Verified real portraits fetched via official Wikipedia REST / MediaWiki API (Wikimedia Commons media)
// Local files stored in /public/assets/leaders/

export type LeaderGroup = "all" | "ai" | "ceo" | "legends" | "creators";

export interface TechLeaderRecord {
  slug: string;
  name: string;
  ruName: string;
  role: string;
  company: string;
  group: Exclude<LeaderGroup, "all">;
  imageSrc: string;
  sourceUrl: string;
  tags: string;
}

import { assetUrl } from './assetUrl';

const TECH_LEADERS_RAW: TechLeaderRecord[] = [
  {
    "slug": "sam-altman",
    "name": "Sam Altman",
    "ruName": "Сэм Альтман",
    "role": "CEO, OpenAI",
    "company": "OpenAI",
    "group": "ai",
    "imageSrc": "/assets/leaders/sam-altman.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sam_Altman",
    "tags": "sam altman сэм альтман ceo, openai openai openai chatgpt gpt codex altman сэм альтман"
  },
  {
    "slug": "dario-amodei",
    "name": "Dario Amodei",
    "ruName": "Дарио Амодеи",
    "role": "CEO, Anthropic",
    "company": "Anthropic",
    "group": "ai",
    "imageSrc": "/assets/leaders/dario-amodei.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dario_Amodei",
    "tags": "dario amodei дарио амодеи ceo, anthropic anthropic anthropic claude amodei дарио амодеи"
  },
  {
    "slug": "demis-hassabis",
    "name": "Demis Hassabis",
    "ruName": "Демис Хассабис",
    "role": "CEO, Google DeepMind",
    "company": "Google DeepMind",
    "group": "ai",
    "imageSrc": "/assets/leaders/demis-hassabis.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Demis_Hassabis",
    "tags": "demis hassabis демис хассабис ceo, google deepmind google deepmind google deepmind gemini alphafold nobel хассабис"
  },
  {
    "slug": "andrej-karpathy",
    "name": "Andrej Karpathy",
    "ruName": "Андрей Карпати",
    "role": "Founder, Eureka Labs · ex-OpenAI",
    "company": "Eureka Labs",
    "group": "ai",
    "imageSrc": "/assets/leaders/andrej-karpathy.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Andrej_Karpathy",
    "tags": "andrej karpathy андрей карпати founder, eureka labs · ex-openai eureka labs karpathy openai tesla llm vibe coding карпати"
  },
  {
    "slug": "ilya-sutskever",
    "name": "Ilya Sutskever",
    "ruName": "Илья Суцкевер",
    "role": "Co-founder, SSI · ex-OpenAI",
    "company": "SSI",
    "group": "ai",
    "imageSrc": "/assets/leaders/ilya-sutskever.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ilya_Sutskever",
    "tags": "ilya sutskever илья суцкевер co-founder, ssi · ex-openai ssi ssi openai alexnet sutskever суцкевер"
  },
  {
    "slug": "yann-lecun",
    "name": "Yann LeCun",
    "ruName": "Ян Лекун",
    "role": "Chief AI Scientist · Turing Award",
    "company": "Meta AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/yann-lecun.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Yann_LeCun",
    "tags": "yann lecun ян лекун chief ai scientist · turing award meta ai meta ai llama turing lecun лекун"
  },
  {
    "slug": "geoffrey-hinton",
    "name": "Geoffrey Hinton",
    "ruName": "Джеффри Хинтон",
    "role": "AI Pioneer · Nobel Laureate",
    "company": "University of Toronto",
    "group": "ai",
    "imageSrc": "/assets/leaders/geoffrey-hinton.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Geoffrey_Hinton",
    "tags": "geoffrey hinton джеффри хинтон ai pioneer · nobel laureate university of toronto deep learning nobel turing hinton хинтон"
  },
  {
    "slug": "fei-fei-li",
    "name": "Fei-Fei Li",
    "ruName": "Фэй-Фэй Ли",
    "role": "Co-founder, World Labs · Stanford",
    "company": "World Labs",
    "group": "ai",
    "imageSrc": "/assets/leaders/fei-fei-li.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fei-Fei_Li",
    "tags": "fei-fei li фэй-фэй ли co-founder, world labs · stanford world labs imagenet stanford world labs spatial ai ли"
  },
  {
    "slug": "jeff-dean",
    "name": "Jeff Dean",
    "ruName": "Джефф Дин",
    "role": "Chief Scientist, Google",
    "company": "Google",
    "group": "ai",
    "imageSrc": "/assets/leaders/jeff-dean.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jeff_Dean",
    "tags": "jeff dean джефф дин chief scientist, google google google tensorflow mapreduce gemini дин"
  },
  {
    "slug": "mustafa-suleyman",
    "name": "Mustafa Suleyman",
    "ruName": "Мустафа Сулейман",
    "role": "CEO, Microsoft AI",
    "company": "Microsoft AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/mustafa-suleyman.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mustafa_Suleyman",
    "tags": "mustafa suleyman мустафа сулейман ceo, microsoft ai microsoft ai microsoft deepmind inflection copilot сулейман"
  },
  {
    "slug": "arthur-mensch",
    "name": "Arthur Mensch",
    "ruName": "Артур Менш",
    "role": "CEO, Mistral AI",
    "company": "Mistral AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/arthur-mensch.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Arthur_Mensch",
    "tags": "arthur mensch артур менш ceo, mistral ai mistral ai mistral france europe llm менш"
  },
  {
    "slug": "alexandr-wang",
    "name": "Alexandr Wang",
    "ruName": "Александр Ванг",
    "role": "Founder, Scale AI",
    "company": "Scale AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/alexandr-wang.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alexandr_Wang",
    "tags": "alexandr wang александр ванг founder, scale ai scale ai scale ai data meta wang ванг"
  },
  {
    "slug": "yoshua-bengio",
    "name": "Yoshua Bengio",
    "ruName": "Йошуа Бенжио",
    "role": "AI Pioneer · Turing Award",
    "company": "Mila",
    "group": "ai",
    "imageSrc": "/assets/leaders/yoshua-bengio.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Yoshua_Bengio",
    "tags": "yoshua bengio йошуа бенжио ai pioneer · turing award mila deep learning turing mila bengio бенжио"
  },
  {
    "slug": "andrew-ng",
    "name": "Andrew Ng",
    "ruName": "Эндрю Ын",
    "role": "Founder, DeepLearning.AI",
    "company": "DeepLearning.AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/andrew-ng.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Andrew_Ng",
    "tags": "andrew ng эндрю ын founder, deeplearning.ai deeplearning.ai coursera stanford deeplearning ng ын"
  },
  {
    "slug": "greg-brockman",
    "name": "Greg Brockman",
    "ruName": "Грег Брокман",
    "role": "President, OpenAI",
    "company": "OpenAI",
    "group": "ai",
    "imageSrc": "/assets/leaders/greg-brockman.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Greg_Brockman",
    "tags": "greg brockman грег брокман president, openai openai openai stripe brockman брокман"
  },
  {
    "slug": "jensen-huang",
    "name": "Jensen Huang",
    "ruName": "Дженсен Хуанг",
    "role": "CEO, NVIDIA",
    "company": "NVIDIA",
    "group": "ceo",
    "imageSrc": "/assets/leaders/jensen-huang.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jensen_Huang",
    "tags": "jensen huang дженсен хуанг ceo, nvidia nvidia nvidia gpu cuda blackwell huang хуанг"
  },
  {
    "slug": "elon-musk",
    "name": "Elon Musk",
    "ruName": "Илон Маск",
    "role": "CEO, xAI · Tesla · SpaceX",
    "company": "xAI / X",
    "group": "ceo",
    "imageSrc": "/assets/leaders/elon-musk.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Elon_Musk",
    "tags": "elon musk илон маск ceo, xai · tesla · spacex xai / x xai grok twitter x tesla spacex musk маск"
  },
  {
    "slug": "mark-zuckerberg",
    "name": "Mark Zuckerberg",
    "ruName": "Марк Цукерберг",
    "role": "CEO, Meta",
    "company": "Meta",
    "group": "ceo",
    "imageSrc": "/assets/leaders/mark-zuckerberg.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mark_Zuckerberg",
    "tags": "mark zuckerberg марк цукерберг ceo, meta meta meta llama facebook instagram threads zuckerberg цукерберг"
  },
  {
    "slug": "sundar-pichai",
    "name": "Sundar Pichai",
    "ruName": "Сундар Пичаи",
    "role": "CEO, Google & Alphabet",
    "company": "Google",
    "group": "ceo",
    "imageSrc": "/assets/leaders/sundar-pichai.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sundar_Pichai",
    "tags": "sundar pichai сундар пичаи ceo, google & alphabet google google alphabet gemini chrome pichai пичаи"
  },
  {
    "slug": "satya-nadella",
    "name": "Satya Nadella",
    "ruName": "Сатья Наделла",
    "role": "CEO, Microsoft",
    "company": "Microsoft",
    "group": "ceo",
    "imageSrc": "/assets/leaders/satya-nadella.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Satya_Nadella",
    "tags": "satya nadella сатья наделла ceo, microsoft microsoft microsoft azure copilot github nadella наделла"
  },
  {
    "slug": "tim-cook",
    "name": "Tim Cook",
    "ruName": "Тим Кук",
    "role": "CEO, Apple",
    "company": "Apple",
    "group": "ceo",
    "imageSrc": "/assets/leaders/tim-cook.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tim_Cook",
    "tags": "tim cook тим кук ceo, apple apple apple iphone mac ios cook кук"
  },
  {
    "slug": "lisa-su",
    "name": "Lisa Su",
    "ruName": "Лиза Су",
    "role": "CEO, AMD",
    "company": "AMD",
    "group": "ceo",
    "imageSrc": "/assets/leaders/lisa-su.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lisa_Su",
    "tags": "lisa su лиза су ceo, amd amd amd ryzen gpu chips su су"
  },
  {
    "slug": "pavel-durov",
    "name": "Pavel Durov",
    "ruName": "Павел Дуров",
    "role": "Founder, Telegram · ex-VK",
    "company": "Telegram",
    "group": "ceo",
    "imageSrc": "/assets/leaders/pavel-durov.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pavel_Durov",
    "tags": "pavel durov павел дуров founder, telegram · ex-vk telegram telegram vk ton russia durov павел дуров"
  },
  {
    "slug": "jeff-bezos",
    "name": "Jeff Bezos",
    "ruName": "Джефф Безос",
    "role": "Founder, Amazon & AWS",
    "company": "Amazon",
    "group": "ceo",
    "imageSrc": "/assets/leaders/jeff-bezos.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jeff_Bezos",
    "tags": "jeff bezos джефф безос founder, amazon & aws amazon amazon aws blue origin bezos безос"
  },
  {
    "slug": "bill-gates",
    "name": "Bill Gates",
    "ruName": "Билл Гейтс",
    "role": "Co-founder, Microsoft",
    "company": "Microsoft",
    "group": "legends",
    "imageSrc": "/assets/leaders/bill-gates.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bill_Gates",
    "tags": "bill gates билл гейтс co-founder, microsoft microsoft microsoft windows gates билл гейтс"
  },
  {
    "slug": "steve-jobs",
    "name": "Steve Jobs",
    "ruName": "Стив Джобс",
    "role": "Co-founder, Apple",
    "company": "Apple",
    "group": "legends",
    "imageSrc": "/assets/leaders/steve-jobs.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Steve_Jobs",
    "tags": "steve jobs стив джобс co-founder, apple apple apple mac iphone pixar jobs стив джобс"
  },
  {
    "slug": "linus-torvalds",
    "name": "Linus Torvalds",
    "ruName": "Линус Торвальдс",
    "role": "Creator, Linux & Git",
    "company": "Linux Foundation",
    "group": "legends",
    "imageSrc": "/assets/leaders/linus-torvalds.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Linus_Torvalds",
    "tags": "linus torvalds линус торвальдс creator, linux & git linux foundation linux git kernel open source torvalds торвальдс"
  },
  {
    "slug": "guido-van-rossum",
    "name": "Guido van Rossum",
    "ruName": "Гвидо ван Россум",
    "role": "Creator, Python",
    "company": "Python",
    "group": "legends",
    "imageSrc": "/assets/leaders/guido-van-rossum.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Guido_van_Rossum",
    "tags": "guido van rossum гвидо ван россум creator, python python python language creator rossum россум"
  },
  {
    "slug": "vitalik-buterin",
    "name": "Vitalik Buterin",
    "ruName": "Виталик Бутерин",
    "role": "Co-founder, Ethereum",
    "company": "Ethereum",
    "group": "legends",
    "imageSrc": "/assets/leaders/vitalik-buterin.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vitalik_Buterin",
    "tags": "vitalik buterin виталик бутерин co-founder, ethereum ethereum ethereum crypto web3 buterin бутерин"
  },
  {
    "slug": "arkady-volozh",
    "name": "Arkady Volozh",
    "ruName": "Аркадий Волож",
    "role": "CEO, Nebius · Co-founder, Yandex",
    "company": "Nebius / Yandex",
    "group": "ceo",
    "imageSrc": "/assets/leaders/arkady-volozh.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Arkady_Volozh",
    "tags": "arkady volozh аркадий волож ceo, nebius · co-founder, yandex nebius / yandex yandex nebius cloud gpu russia volozh волож"
  },
  {
    "slug": "dylan-field",
    "name": "Dylan Field",
    "ruName": "Дилан Филд",
    "role": "CEO, Figma",
    "company": "Figma",
    "group": "ceo",
    "imageSrc": "/assets/leaders/dylan-field.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dylan_Field",
    "tags": "dylan field дилан филд ceo, figma figma figma design ui field филд"
  },
  {
    "slug": "brian-chesky",
    "name": "Brian Chesky",
    "ruName": "Брайан Чески",
    "role": "CEO, Airbnb",
    "company": "Airbnb",
    "group": "ceo",
    "imageSrc": "/assets/leaders/brian-chesky.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brian_Chesky",
    "tags": "brian chesky брайан чески ceo, airbnb airbnb airbnb design startup chesky чески"
  },
  {
    "slug": "mira-murati",
    "name": "Mira Murati",
    "ruName": "Мира Мурати",
    "role": "Founder, Thinking Machines · ex-CTO OpenAI",
    "company": "Thinking Machines Lab",
    "group": "ai",
    "imageSrc": "/assets/leaders/mira-murati.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Mira_Murati",
    "tags": "mira murati мира мурати founder, thinking machines · ex-cto openai thinking machines lab openai thinking machines cto chatgpt miramurati мурати"
  },
  {
    "slug": "francois-chollet",
    "name": "François Chollet",
    "ruName": "Франсуа Шолле",
    "role": "Creator of Keras · Co-founder, ARC Prize",
    "company": "ARC Prize / Keras",
    "group": "ai",
    "imageSrc": "/assets/leaders/francois-chollet.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Fran%C3%A7ois_Chollet",
    "tags": "françois chollet франсуа шолле creator of keras · co-founder, arc prize arc prize / keras keras arc agi deep learning chollet шолле"
  },
  {
    "slug": "jurgen-schmidhuber",
    "name": "Jürgen Schmidhuber",
    "ruName": "Юрген Шмидхубер",
    "role": "Co-creator of LSTM · AI Pioneer",
    "company": "KAUST / IDSIA",
    "group": "ai",
    "imageSrc": "/assets/leaders/jurgen-schmidhuber.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/J%C3%BCrgen_Schmidhuber",
    "tags": "jürgen schmidhuber юрген шмидхубер co-creator of lstm · ai pioneer kaust / idsia lstm rnn neural network pioneer schmidhuber шмидхубер"
  },
  {
    "slug": "richard-sutton",
    "name": "Richard S. Sutton",
    "ruName": "Ричард Саттон",
    "role": "Father of Reinforcement Learning · Turing Award",
    "company": "University of Alberta",
    "group": "ai",
    "imageSrc": "/assets/leaders/richard-sutton.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Richard_S._Sutton",
    "tags": "richard s. sutton ричард саттон father of reinforcement learning · turing award university of alberta rl reinforcement learning turing award sutton саттон"
  },
  {
    "slug": "ian-goodfellow",
    "name": "Ian Goodfellow",
    "ruName": "Ян Гудфеллоу",
    "role": "Inventor of GANs · DeepMind Research",
    "company": "Google DeepMind",
    "group": "ai",
    "imageSrc": "/assets/leaders/ian-goodfellow.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ian_Goodfellow",
    "tags": "ian goodfellow ян гудфеллоу inventor of gans · deepmind research google deepmind gan generative adversarial deep learning goodfellow гудфеллоу"
  },
  {
    "slug": "shane-legg",
    "name": "Shane Legg",
    "ruName": "Шейн Легг",
    "role": "Co-founder & Chief AGI Scientist, DeepMind",
    "company": "Google DeepMind",
    "group": "ai",
    "imageSrc": "/assets/leaders/shane-legg.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Shane_Legg",
    "tags": "shane legg шейн легг co-founder & chief agi scientist, deepmind google deepmind deepmind agi google legg легг"
  },
  {
    "slug": "kai-fu-lee",
    "name": "Kai-Fu Lee",
    "ruName": "Кай-Фу Ли",
    "role": "Founder, 01.AI · Sinovation Ventures",
    "company": "01.AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/kai-fu-lee.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kai-Fu_Lee",
    "tags": "kai-fu lee кай-фу ли founder, 01.ai · sinovation ventures 01.ai china 01.ai yi llm google china kaifu кай фу ли"
  },
  {
    "slug": "aidan-gomez",
    "name": "Aidan Gomez",
    "ruName": "Эйдан Гомес",
    "role": "CEO, Cohere · Transformer Co-author",
    "company": "Cohere",
    "group": "ai",
    "imageSrc": "/assets/leaders/aidan-gomez.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Aidan_Gomez",
    "tags": "aidan gomez эйдан гомес ceo, cohere · transformer co-author cohere cohere transformer attention llm gomez гомес"
  },
  {
    "slug": "emad-mostaque",
    "name": "Emad Mostaque",
    "ruName": "Эмад Мостак",
    "role": "Founder, Intelligent Internet · ex-Stability AI",
    "company": "Stability AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/emad-mostaque.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Emad_Mostaque",
    "tags": "emad mostaque эмад мостак founder, intelligent internet · ex-stability ai stability ai stable diffusion stability ai image gen mostaque мостак"
  },
  {
    "slug": "jeremy-howard",
    "name": "Jeremy Howard",
    "ruName": "Джереми Ховард",
    "role": "Co-founder, fast.ai · Answer.AI",
    "company": "fast.ai / Answer.AI",
    "group": "ai",
    "imageSrc": "/assets/leaders/jeremy-howard.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jeremy_Howard_(entrepreneur)",
    "tags": "jeremy howard джереми ховард co-founder, fast.ai · answer.ai fast.ai / answer.ai fast.ai answer.ai kaggle deep learning howard ховард"
  },
  {
    "slug": "liang-wenfeng",
    "name": "Liang Wenfeng",
    "ruName": "Лян Вэньфэн",
    "role": "Founder & CEO, DeepSeek",
    "company": "DeepSeek",
    "group": "ai",
    "imageSrc": "/assets/leaders/liang-wenfeng.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Liang_Wenfeng",
    "tags": "liang wenfeng лян вэньфэн founder & ceo, deepseek deepseek deepseek r1 china llm quant high-flyer лян вэньфэн"
  },
  {
    "slug": "daphne-koller",
    "name": "Daphne Koller",
    "ruName": "Дафна Коллер",
    "role": "Founder, insitro · Co-founder, Coursera",
    "company": "insitro / Coursera",
    "group": "ai",
    "imageSrc": "/assets/leaders/daphne-koller.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Daphne_Koller",
    "tags": "daphne koller дафна коллер founder, insitro · co-founder, coursera insitro / coursera stanford coursera ml ai biotech koller коллер"
  },
  {
    "slug": "sebastian-thrun",
    "name": "Sebastian Thrun",
    "ruName": "Себастьян Трун",
    "role": "Founder, Google X & Udacity · Self-Driving AI",
    "company": "Google X / Udacity",
    "group": "ai",
    "imageSrc": "/assets/leaders/sebastian-thrun.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sebastian_Thrun",
    "tags": "sebastian thrun себастьян трун founder, google x & udacity · self-driving ai google x / udacity google x waymo udacity robotics ai thrun трун"
  },
  {
    "slug": "larry-page",
    "name": "Larry Page",
    "ruName": "Ларри Пейдж",
    "role": "Co-founder, Google & Alphabet",
    "company": "Google",
    "group": "ceo",
    "imageSrc": "/assets/leaders/larry-page.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Larry_Page",
    "tags": "larry page ларри пейдж co-founder, google & alphabet google google alphabet search founder page ларри пейдж"
  },
  {
    "slug": "sergey-brin",
    "name": "Sergey Brin",
    "ruName": "Сергей Брин",
    "role": "Co-founder, Google · Gemini AI Contributor",
    "company": "Google",
    "group": "ceo",
    "imageSrc": "/assets/leaders/sergey-brin.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Sergey_Brin",
    "tags": "sergey brin сергей брин co-founder, google · gemini ai contributor google google alphabet gemini founder brin сергей брин"
  },
  {
    "slug": "eric-schmidt",
    "name": "Eric Schmidt",
    "ruName": "Эрик Шмидт",
    "role": "Former CEO, Google",
    "company": "Google / Schmidt Sciences",
    "group": "ceo",
    "imageSrc": "/assets/leaders/eric-schmidt.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Eric_Schmidt",
    "tags": "eric schmidt эрик шмидт former ceo, google google / schmidt sciences google ceo ai policy schmidt эрик шмидт"
  },
  {
    "slug": "neal-mohan",
    "name": "Neal Mohan",
    "ruName": "Нил Мохан",
    "role": "CEO, YouTube",
    "company": "YouTube",
    "group": "ceo",
    "imageSrc": "/assets/leaders/neal-mohan.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Neal_Mohan",
    "tags": "neal mohan нил мохан ceo, youtube youtube youtube google video ceo mohan нил мохан"
  },
  {
    "slug": "craig-federighi",
    "name": "Craig Federighi",
    "ruName": "Крейг Федериги",
    "role": "SVP Software Engineering, Apple (iOS/macOS)",
    "company": "Apple",
    "group": "ceo",
    "imageSrc": "/assets/leaders/craig-federighi.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Craig_Federighi",
    "tags": "craig federighi крейг федериги svp software engineering, apple (ios/macos) apple apple ios macos wwdc software federighi федериги"
  },
  {
    "slug": "jony-ive",
    "name": "Jony Ive",
    "ruName": "Джони Айв",
    "role": "Founder, LoveFrom & io · ex-Chief Design, Apple",
    "company": "LoveFrom / OpenAI io",
    "group": "ceo",
    "imageSrc": "/assets/leaders/jony-ive.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jony_Ive",
    "tags": "jony ive джони айв founder, lovefrom & io · ex-chief design, apple lovefrom / openai io apple design iphone openai io ive джони айв"
  },
  {
    "slug": "andy-jassy",
    "name": "Andy Jassy",
    "ruName": "Энди Ясси",
    "role": "CEO, Amazon · ex-CEO AWS",
    "company": "Amazon / AWS",
    "group": "ceo",
    "imageSrc": "/assets/leaders/andy-jassy.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Andy_Jassy",
    "tags": "andy jassy энди ясси ceo, amazon · ex-ceo aws amazon / aws amazon aws cloud ceo jassy ясси"
  },
  {
    "slug": "daniel-ek",
    "name": "Daniel Ek",
    "ruName": "Даниэль Эк",
    "role": "Co-founder & CEO, Spotify",
    "company": "Spotify",
    "group": "ceo",
    "imageSrc": "/assets/leaders/daniel-ek.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Daniel_Ek",
    "tags": "daniel ek даниэль эк co-founder & ceo, spotify spotify spotify sweden europe music ceo ek даниэль эк"
  },
  {
    "slug": "jack-dorsey",
    "name": "Jack Dorsey",
    "ruName": "Джек Дорси",
    "role": "Co-founder, Twitter · CEO, Block",
    "company": "Block / ex-Twitter",
    "group": "ceo",
    "imageSrc": "/assets/leaders/jack-dorsey.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jack_Dorsey",
    "tags": "jack dorsey джек дорси co-founder, twitter · ceo, block block / ex-twitter twitter block square bluesky bitcoin dorsey джек дорси"
  },
  {
    "slug": "reed-hastings",
    "name": "Reed Hastings",
    "ruName": "Рид Хастингс",
    "role": "Co-founder & Chairman, Netflix",
    "company": "Netflix",
    "group": "ceo",
    "imageSrc": "/assets/leaders/reed-hastings.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Reed_Hastings",
    "tags": "reed hastings рид хастингс co-founder & chairman, netflix netflix netflix streaming ceo hastings рид хастингс"
  },
  {
    "slug": "patrick-collison",
    "name": "Patrick Collison",
    "ruName": "Патрик Коллисон",
    "role": "Co-founder & CEO, Stripe",
    "company": "Stripe",
    "group": "ceo",
    "imageSrc": "/assets/leaders/patrick-collison.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Patrick_Collison",
    "tags": "patrick collison патрик коллисон co-founder & ceo, stripe stripe stripe fintech payments ireland europe collison коллисон"
  },
  {
    "slug": "paul-graham",
    "name": "Paul Graham",
    "ruName": "Пол Грэм",
    "role": "Co-founder, Y Combinator · Essayist",
    "company": "Y Combinator",
    "group": "ceo",
    "imageSrc": "/assets/leaders/paul-graham.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Paul_Graham_(programmer)",
    "tags": "paul graham пол грэм co-founder, y combinator · essayist y combinator y combinator yc startups lisp essays graham пол грэм"
  },
  {
    "slug": "marc-andreessen",
    "name": "Marc Andreessen",
    "ruName": "Марк Андриссен",
    "role": "Co-founder, a16z & Netscape",
    "company": "Andreessen Horowitz (a16z)",
    "group": "ceo",
    "imageSrc": "/assets/leaders/marc-andreessen.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Marc_Andreessen",
    "tags": "marc andreessen марк андриссен co-founder, a16z & netscape andreessen horowitz (a16z) a16z vc mosaic netscape browser andreessen андриссен"
  },
  {
    "slug": "peter-thiel",
    "name": "Peter Thiel",
    "ruName": "Питер Тиль",
    "role": "Co-founder, PayPal & Palantir · Founders Fund",
    "company": "Palantir / Founders Fund",
    "group": "ceo",
    "imageSrc": "/assets/leaders/peter-thiel.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Peter_Thiel",
    "tags": "peter thiel питер тиль co-founder, paypal & palantir · founders fund palantir / founders fund paypal palantir vc zero to one thiel питер тиль"
  },
  {
    "slug": "reid-hoffman",
    "name": "Reid Hoffman",
    "ruName": "Рид Хоффман",
    "role": "Co-founder, LinkedIn & Inflection AI",
    "company": "LinkedIn / Greylock",
    "group": "ceo",
    "imageSrc": "/assets/leaders/reid-hoffman.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Reid_Hoffman",
    "tags": "reid hoffman рид хоффман co-founder, linkedin & inflection ai linkedin / greylock linkedin inflection greylock vc hoffman хоффман"
  },
  {
    "slug": "evan-spiegel",
    "name": "Evan Spiegel",
    "ruName": "Эван Шпигель",
    "role": "Co-founder & CEO, Snap (Snapchat)",
    "company": "Snap Inc.",
    "group": "ceo",
    "imageSrc": "/assets/leaders/evan-spiegel.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Evan_Spiegel",
    "tags": "evan spiegel эван шпигель co-founder & ceo, snap (snapchat) snap inc. snapchat snap social ar spiegel шпигель"
  },
  {
    "slug": "kevin-systrom",
    "name": "Kevin Systrom",
    "ruName": "Кевин Систром",
    "role": "Co-founder, Instagram",
    "company": "Instagram",
    "group": "ceo",
    "imageSrc": "/assets/leaders/kevin-systrom.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Kevin_Systrom",
    "tags": "kevin systrom кевин систром co-founder, instagram instagram instagram social photo founder systrom систром"
  },
  {
    "slug": "meredith-whittaker",
    "name": "Meredith Whittaker",
    "ruName": "Мередит Уиттакер",
    "role": "President, Signal Foundation",
    "company": "Signal",
    "group": "ceo",
    "imageSrc": "/assets/leaders/meredith-whittaker.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Meredith_Whittaker",
    "tags": "meredith whittaker мередит уиттакер president, signal foundation signal signal privacy messenger ai ethics whittaker уиттакер"
  },
  {
    "slug": "palmer-luckey",
    "name": "Palmer Luckey",
    "ruName": "Палмер Лаки",
    "role": "Founder, Anduril & Oculus VR",
    "company": "Anduril / Oculus",
    "group": "ceo",
    "imageSrc": "/assets/leaders/palmer-luckey.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Palmer_Luckey",
    "tags": "palmer luckey палмер лаки founder, anduril & oculus vr anduril / oculus anduril oculus vr defense tech luckey палмер лаки"
  },
  {
    "slug": "gabe-newell",
    "name": "Gabe Newell",
    "ruName": "Гейб Ньюэлл",
    "role": "Co-founder & President, Valve (Steam)",
    "company": "Valve / Steam",
    "group": "ceo",
    "imageSrc": "/assets/leaders/gabe-newell.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Gabe_Newell",
    "tags": "gabe newell гейб ньюэлл co-founder & president, valve (steam) valve / steam valve steam half-life gaming linux steamos gaben гейб ньюэлл"
  },
  {
    "slug": "tim-sweeney",
    "name": "Tim Sweeney",
    "ruName": "Тим Суини",
    "role": "Founder & CEO, Epic Games (Unreal Engine)",
    "company": "Epic Games",
    "group": "ceo",
    "imageSrc": "/assets/leaders/tim-sweeney.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tim_Sweeney",
    "tags": "tim sweeney тим суини founder & ceo, epic games (unreal engine) epic games epic games unreal engine fortnite sweeney тим суини"
  },
  {
    "slug": "tobias-lutke",
    "name": "Tobias Lütke",
    "ruName": "Тобиас Лютке",
    "role": "Co-founder & CEO, Shopify",
    "company": "Shopify",
    "group": "ceo",
    "imageSrc": "/assets/leaders/tobias-lutke.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tobias_L%C3%BCtke",
    "tags": "tobias lütke тобиас лютке co-founder & ceo, shopify shopify shopify ecommerce canada germany lutke лютке"
  },
  {
    "slug": "brian-armstrong",
    "name": "Brian Armstrong",
    "ruName": "Брайан Армстронг",
    "role": "Co-founder & CEO, Coinbase",
    "company": "Coinbase",
    "group": "ceo",
    "imageSrc": "/assets/leaders/brian-armstrong.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brian_Armstrong_(businessman)",
    "tags": "brian armstrong брайан армстронг co-founder & ceo, coinbase coinbase coinbase crypto web3 armstrong армстронг"
  },
  {
    "slug": "changpeng-zhao",
    "name": "Changpeng Zhao (CZ)",
    "ruName": "Чанпэн Чжао (CZ)",
    "role": "Founder, Binance",
    "company": "Binance",
    "group": "ceo",
    "imageSrc": "/assets/leaders/changpeng-zhao.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Changpeng_Zhao",
    "tags": "changpeng zhao (cz) чанпэн чжао (cz) founder, binance binance binance cz crypto web3 zhao чанпэн чжао"
  },
  {
    "slug": "jack-ma",
    "name": "Jack Ma",
    "ruName": "Джек Ма",
    "role": "Co-founder, Alibaba Group",
    "company": "Alibaba",
    "group": "ceo",
    "imageSrc": "/assets/leaders/jack-ma.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Jack_Ma",
    "tags": "jack ma джек ма co-founder, alibaba group alibaba alibaba china taobao alipay qwen jack ma джек ма"
  },
  {
    "slug": "ma-huateng",
    "name": "Pony Ma (Ma Huateng)",
    "ruName": "Пони Ма (Ма Хуатэн)",
    "role": "Founder & CEO, Tencent (WeChat / QQ)",
    "company": "Tencent",
    "group": "ceo",
    "imageSrc": "/assets/leaders/ma-huateng.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Pony_Ma",
    "tags": "pony ma (ma huateng) пони ма (ма хуатэн) founder & ceo, tencent (wechat / qq) tencent tencent wechat qq china pony ma ма хуатэн"
  },
  {
    "slug": "lei-jun",
    "name": "Lei Jun",
    "ruName": "Лэй Цзюнь",
    "role": "Founder & CEO, Xiaomi",
    "company": "Xiaomi",
    "group": "ceo",
    "imageSrc": "/assets/leaders/lei-jun.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lei_Jun",
    "tags": "lei jun лэй цзюнь founder & ceo, xiaomi xiaomi xiaomi china smartphones ev lei jun лэй цзюнь"
  },
  {
    "slug": "ren-zhengfei",
    "name": "Ren Zhengfei",
    "ruName": "Жэнь Чжэнфэй",
    "role": "Founder & CEO, Huawei",
    "company": "Huawei",
    "group": "ceo",
    "imageSrc": "/assets/leaders/ren-zhengfei.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Ren_Zhengfei",
    "tags": "ren zhengfei жэнь чжэнфэй founder & ceo, huawei huawei huawei china telecom harmonyos ren zhengfei жэнь чжэнфэй"
  },
  {
    "slug": "robin-li",
    "name": "Robin Li",
    "ruName": "Робин Ли",
    "role": "Co-founder & CEO, Baidu (ERNIE AI)",
    "company": "Baidu",
    "group": "ceo",
    "imageSrc": "/assets/leaders/robin-li.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Robin_Li",
    "tags": "robin li робин ли co-founder & ceo, baidu (ernie ai) baidu baidu china search ernie ai robin li робин ли"
  },
  {
    "slug": "morris-chang",
    "name": "Morris Chang",
    "ruName": "Моррис Чан",
    "role": "Founder, TSMC",
    "company": "TSMC",
    "group": "ceo",
    "imageSrc": "/assets/leaders/morris-chang.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Morris_Chang",
    "tags": "morris chang моррис чан founder, tsmc tsmc tsmc taiwan semiconductors chips nvidia apple chang моррис чан"
  },
  {
    "slug": "masayoshi-son",
    "name": "Masayoshi Son",
    "ruName": "Масаёси Сон",
    "role": "Founder & CEO, SoftBank · Arm / Stargate",
    "company": "SoftBank",
    "group": "ceo",
    "imageSrc": "/assets/leaders/masayoshi-son.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Masayoshi_Son",
    "tags": "masayoshi son масаёси сон founder & ceo, softbank · arm / stargate softbank softbank arm japan stargate ai investor son масаёси сон"
  },
  {
    "slug": "eugene-kaspersky",
    "name": "Eugene Kaspersky",
    "ruName": "Евгений Касперский",
    "role": "Co-founder & CEO, Kaspersky",
    "company": "Kaspersky",
    "group": "ceo",
    "imageSrc": "/assets/leaders/eugene-kaspersky.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Eugene_Kaspersky",
    "tags": "eugene kaspersky евгений касперский co-founder & ceo, kaspersky kaspersky kaspersky cybersecurity russia касперский евгений"
  },
  {
    "slug": "oleg-tinkov",
    "name": "Oleg Tinkov",
    "ruName": "Олег Тиньков",
    "role": "Founder, Tinkoff Bank",
    "company": "ex-Tinkoff",
    "group": "ceo",
    "imageSrc": "/assets/leaders/oleg-tinkov.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Oleg_Tinkov",
    "tags": "oleg tinkov олег тиньков founder, tinkoff bank ex-tinkoff tinkoff fintech bank russia тиньков олег"
  },
  {
    "slug": "nat-friedman",
    "name": "Nat Friedman",
    "ruName": "Нэт Фридман",
    "role": "Investor · Former CEO, GitHub",
    "company": "ex-GitHub / AI Grant",
    "group": "ceo",
    "imageSrc": "/assets/leaders/nat-friedman.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Nat_Friedman",
    "tags": "nat friedman нэт фридман investor · former ceo, github ex-github / ai grant github xamarin ai grant investor friedman фридман"
  },
  {
    "slug": "michael-dell",
    "name": "Michael Dell",
    "ruName": "Майкл Делл",
    "role": "Founder & CEO, Dell Technologies",
    "company": "Dell",
    "group": "ceo",
    "imageSrc": "/assets/leaders/michael-dell.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Michael_Dell",
    "tags": "michael dell майкл делл founder & ceo, dell technologies dell dell servers hardware ai clusters майкл делл"
  },
  {
    "slug": "alan-turing",
    "name": "Alan Turing",
    "ruName": "Алан Тьюринг",
    "role": "Father of Computer Science & AI",
    "company": "Computer Science",
    "group": "legends",
    "imageSrc": "/assets/leaders/alan-turing.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Alan_Turing",
    "tags": "alan turing алан тьюринг father of computer science & ai computer science turing machine ai pioneer enigma history тьюринг"
  },
  {
    "slug": "tim-berners-lee",
    "name": "Tim Berners-Lee",
    "ruName": "Тим Бернерс-Ли",
    "role": "Inventor of the World Wide Web (HTTP/HTML)",
    "company": "W3C / WWW",
    "group": "legends",
    "imageSrc": "/assets/leaders/tim-berners-lee.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Tim_Berners-Lee",
    "tags": "tim berners-lee тим бернерс-ли inventor of the world wide web (http/html) w3c / www www web html http internet inventor бернерс-ли"
  },
  {
    "slug": "steve-wozniak",
    "name": "Steve Wozniak",
    "ruName": "Стив Возняк",
    "role": "Co-founder, Apple · Creator of Apple I & II",
    "company": "Apple",
    "group": "legends",
    "imageSrc": "/assets/leaders/steve-wozniak.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Steve_Wozniak",
    "tags": "steve wozniak стив возняк co-founder, apple · creator of apple i & ii apple apple woz hardware engineer стив возняк"
  },
  {
    "slug": "john-carmack",
    "name": "John Carmack",
    "ruName": "Джон Кармак",
    "role": "Founder, Keen Technologies · Doom / Quake",
    "company": "Keen Technologies",
    "group": "legends",
    "imageSrc": "/assets/leaders/john-carmack.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/John_Carmack",
    "tags": "john carmack джон кармак founder, keen technologies · doom / quake keen technologies doom quake 3d graphics agi keen carmack джон кармак"
  },
  {
    "slug": "dennis-ritchie",
    "name": "Dennis Ritchie",
    "ruName": "Деннис Ритчи",
    "role": "Creator of C & Co-creator of Unix",
    "company": "Bell Labs",
    "group": "legends",
    "imageSrc": "/assets/leaders/dennis-ritchie.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Dennis_Ritchie",
    "tags": "dennis ritchie деннис ритчи creator of c & co-creator of unix bell labs c language unix bell labs ritchie деннис ритчи"
  },
  {
    "slug": "bjarne-stroustrup",
    "name": "Bjarne Stroustrup",
    "ruName": "Бьёрн Страуструп",
    "role": "Creator of C++",
    "company": "C++ / Columbia",
    "group": "legends",
    "imageSrc": "/assets/leaders/bjarne-stroustrup.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Bjarne_Stroustrup",
    "tags": "bjarne stroustrup бьёрн страуструп creator of c++ c++ / columbia cpp c++ language creator stroustrup страуструп"
  },
  {
    "slug": "brendan-eich",
    "name": "Brendan Eich",
    "ruName": "Брендан Эйх",
    "role": "Creator of JavaScript · CEO, Brave",
    "company": "Brave / JavaScript",
    "group": "legends",
    "imageSrc": "/assets/leaders/brendan-eich.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Brendan_Eich",
    "tags": "brendan eich брендан эйх creator of javascript · ceo, brave brave / javascript javascript js mozilla brave browser eich брендан эйх"
  },
  {
    "slug": "james-gosling",
    "name": "James Gosling",
    "ruName": "Джеймс Гослинг",
    "role": "Father of Java",
    "company": "Java / Sun",
    "group": "legends",
    "imageSrc": "/assets/leaders/james-gosling.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/James_Gosling",
    "tags": "james gosling джеймс гослинг father of java java / sun java jvm language creator gosling гослинг"
  },
  {
    "slug": "anders-hejlsberg",
    "name": "Anders Hejlsberg",
    "ruName": "Андерс Хейлсберг",
    "role": "Lead Architect of TypeScript & C#",
    "company": "Microsoft / TypeScript",
    "group": "legends",
    "imageSrc": "/assets/leaders/anders-hejlsberg.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Anders_Hejlsberg",
    "tags": "anders hejlsberg андерс хейлсберг lead architect of typescript & c# microsoft / typescript typescript ts csharp delphi microsoft hejlsberg хейлсберг"
  },
  {
    "slug": "richard-stallman",
    "name": "Richard Stallman",
    "ruName": "Ричард Столлман",
    "role": "Founder, GNU Project & Free Software Foundation",
    "company": "GNU / FSF",
    "group": "legends",
    "imageSrc": "/assets/leaders/richard-stallman.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Richard_Stallman",
    "tags": "richard stallman ричард столлман founder, gnu project & free software foundation gnu / fsf gnu linux emacs gpl open source stallman столлман"
  },
  {
    "slug": "grace-hopper",
    "name": "Grace Hopper",
    "ruName": "Грейс Хоппер",
    "role": "Compiler Pioneer · COBOL",
    "company": "Computer Science",
    "group": "legends",
    "imageSrc": "/assets/leaders/grace-hopper.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Grace_Hopper",
    "tags": "grace hopper грейс хоппер compiler pioneer · cobol computer science compiler cobol bug computer science hopper хоппер"
  },
  {
    "slug": "donald-knuth",
    "name": "Donald Knuth",
    "ruName": "Дональд Кнут",
    "role": "Author of TAOCP · Creator of TeX",
    "company": "Stanford",
    "group": "legends",
    "imageSrc": "/assets/leaders/donald-knuth.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Donald_Knuth",
    "tags": "donald knuth дональд кнут author of taocp · creator of tex stanford algorithms tex taocp stanford knuth дональд кнут"
  },
  {
    "slug": "claude-shannon",
    "name": "Claude Shannon",
    "ruName": "Клод Шеннон",
    "role": "Father of Information Theory",
    "company": "Bell Labs / MIT",
    "group": "legends",
    "imageSrc": "/assets/leaders/claude-shannon.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Claude_Shannon",
    "tags": "claude shannon клод шеннон father of information theory bell labs / mit information theory bits entropy claude shannon клод шеннон"
  },
  {
    "slug": "vint-cerf",
    "name": "Vint Cerf",
    "ruName": "Винт Серф",
    "role": "Co-designer of TCP/IP · Father of the Internet",
    "company": "Google / Internet",
    "group": "legends",
    "imageSrc": "/assets/leaders/vint-cerf.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Vint_Cerf",
    "tags": "vint cerf винт серф co-designer of tcp/ip · father of the internet google / internet tcp ip internet protocol cerf винт серф"
  },
  {
    "slug": "lex-fridman",
    "name": "Lex Fridman",
    "ruName": "Лекс Фридман",
    "role": "AI Researcher & Host, Lex Fridman Podcast",
    "company": "MIT / Podcast",
    "group": "creators",
    "imageSrc": "/assets/leaders/lex-fridman.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/Lex_Fridman",
    "tags": "lex fridman лекс фридман ai researcher & host, lex fridman podcast mit / podcast podcast youtube ai interviews mit fridman лекс фридман"
  },
  {
    "slug": "marques-brownlee",
    "name": "Marques Brownlee (MKBHD)",
    "ruName": "Маркес Браунли (MKBHD)",
    "role": "Tech Reviewer & Creator, MKBHD",
    "company": "YouTube / MKBHD",
    "group": "creators",
    "imageSrc": "/assets/leaders/marques-brownlee.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Marques_Brownlee",
    "tags": "marques brownlee (mkbhd) маркес браунли (mkbhd) tech reviewer & creator, mkbhd youtube / mkbhd mkbhd youtube tech apple gadgets reviewer маркес браунли"
  },
  {
    "slug": "linus-sebastian",
    "name": "Linus Sebastian (LTT)",
    "ruName": "Линус Себастиан (LTT)",
    "role": "Founder, Linus Media Group (LTT)",
    "company": "Linus Tech Tips",
    "group": "creators",
    "imageSrc": "/assets/leaders/linus-sebastian.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Linus_Sebastian",
    "tags": "linus sebastian (ltt) линус себастиан (ltt) founder, linus media group (ltt) linus tech tips ltt linus tech tips youtube hardware pc линус себастиан"
  },
  {
    "slug": "mrbeast",
    "name": "MrBeast (Jimmy Donaldson)",
    "ruName": "MrBeast (Джимми Дональдсон)",
    "role": "Largest YouTube Creator & Entrepreneur",
    "company": "YouTube / Beast",
    "group": "creators",
    "imageSrc": "/assets/leaders/mrbeast.png",
    "sourceUrl": "https://en.wikipedia.org/wiki/MrBeast",
    "tags": "mrbeast (jimmy donaldson) mrbeast (джимми дональдсон) largest youtube creator & entrepreneur youtube / beast mrbeast youtube creator video viral мистер бист"
  },
  {
    "slug": "casey-neistat",
    "name": "Casey Neistat",
    "ruName": "Кейси Нейстат",
    "role": "Filmmaker & YouTube Creator",
    "company": "YouTube",
    "group": "creators",
    "imageSrc": "/assets/leaders/casey-neistat.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Casey_Neistat",
    "tags": "casey neistat кейси нейстат filmmaker & youtube creator youtube youtube vlog filmmaker video creator кейси нейстат"
  },
  {
    "slug": "pewdiepie",
    "name": "PewDiePie (Felix Kjellberg)",
    "ruName": "PewDiePie (Феликс Чельберг)",
    "role": "YouTube Creator & Linux Enthusiast",
    "company": "YouTube",
    "group": "creators",
    "imageSrc": "/assets/leaders/pewdiepie.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/PewDiePie",
    "tags": "pewdiepie (felix kjellberg) pewdiepie (феликс чельберг) youtube creator & linux enthusiast youtube pewdiepie youtube sweden linux creator пьюдипай"
  },
  {
    "slug": "artemy-lebedev",
    "name": "Artemy Lebedev",
    "ruName": "Артемий Лебедев",
    "role": "Founder, Art. Lebedev Studio · Designer",
    "company": "Студия Лебедева",
    "group": "creators",
    "imageSrc": "/assets/leaders/artemy-lebedev.jpg",
    "sourceUrl": "https://en.wikipedia.org/wiki/Artemy_Lebedev",
    "tags": "artemy lebedev артемий лебедев founder, art. lebedev studio · designer студия лебедева design russia studio vk lebedev артемий лебедев"
  }
];

/** Portraits are local files and follow the deployment base. */
export const TECH_LEADERS: TechLeaderRecord[] = TECH_LEADERS_RAW.map((leader) => ({
  ...leader,
  imageSrc: assetUrl(leader.imageSrc),
}));

