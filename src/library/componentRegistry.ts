import type { Locale } from '../i18n';
import { localize } from '../i18n/localize';

export type ComponentGroupId =
  'all' | 'devices' | 'graphics' | 'typography' | 'cards' | 'code' | 'surfaces';

export type SceneRoleId =
  | 'all'
  | 'hook'
  | 'explainer'
  | 'comparison'
  | 'proof'
  | 'callout'
  | 'demo'
  | 'transition'
  | 'outro';

export type AspectRatioTag = '9:16' | '16:9' | '1:1';

export interface ComponentPropSpec {
  name: string;
  type: string;
  required?: boolean;
  description: string;
}

export interface AgentComponentMeta {
  id: string;
  name: string;
  title: string;
  group: Exclude<ComponentGroupId, 'all'>;
  theme: 'dark' | 'light' | 'both';
  role: Exclude<SceneRoleId, 'all'>;
  aspectRatios: AspectRatioTag[];
  durationSec: [number, number];
  motionStyle: string;
  tags: string[];
  description: string;
  whenToUse: string;
  avoidWhen: string;
  props: ComponentPropSpec[];
  pairsWith: string[];
  sourceFile: string;
  snippet: string;
}

export const SCENE_ROLE_LABELS: Record<Exclude<SceneRoleId, 'all'>, string> = {
  hook: 'Хук / Интро',
  explainer: 'Объяснение',
  comparison: 'Сравнение',
  proof: 'Пруф / Метрика',
  callout: 'Акцент / Титр',
  demo: 'Демо ОС / Кода',
  transition: 'Переход / Фон',
  outro: 'Финал / CTA',
};

export const SCENE_ROLE_OPTIONS: Array<{ id: SceneRoleId; label: string }> = [
  { id: 'all', label: 'Все роли' },
  { id: 'hook', label: 'Хук / Интро' },
  { id: 'explainer', label: 'Объяснение' },
  { id: 'comparison', label: 'Сравнение' },
  { id: 'proof', label: 'Пруф / Метрика' },
  { id: 'callout', label: 'Акцент / Титр' },
  { id: 'demo', label: 'Демо ОС / Кода' },
  { id: 'transition', label: 'Переход / Фон' },
  { id: 'outro', label: 'Финал / CTA' },
];

export const COMPONENT_REGISTRY: AgentComponentMeta[] = [
  {
    id: 'kinetic-dark-heading',
    name: 'SceneHeading',
    title: 'Кинетический заголовок (Dark)',
    group: 'typography',
    theme: 'dark',
    role: 'hook',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.8, 3.5],
    motionStyle: 'blur-reveal',
    tags: ['хук', 'заголовок', 'интро', 'кинетика', 'blur', '120fps', 'dark', 'heading'],
    description: 'Плавный выход строк из блюра в резкость с задержкой по таймлайну 120 fps.',
    whenToUse: 'Ставь в первые 0–3 секунды ролика или на смене главы, чтобы задать главный тезис.',
    avoidWhen: 'Не используй длиннее 3 строк и не ставь поверх пёстрого фона без затемнения.',
    props: [
      {
        name: 'lines',
        type: 'string[]',
        required: true,
        description: 'Массив коротких строк заголовка (оптимально 2–3).',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Локальное время сцены в секундах.',
      },
      {
        name: 'startTimes',
        type: 'number[]',
        description: 'Таймкоды старта появления каждой строки.',
      },
    ],
    pairsWith: ['chapter-keycap-hook', 'model-limit-card', 'transition-wipe-deck'],
    sourceFile: 'src/components/motion/Primitives.tsx',
    snippet: `<SceneHeading lines={['почему лимиты', 'улетают']} t={lt} startTimes={[0, 0.25]} />`,
  },
  {
    id: 'editorial-light-headline',
    name: 'LightHeadline',
    title: 'Редакционный заголовок + курсив',
    group: 'typography',
    theme: 'light',
    role: 'hook',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.0, 3.8],
    motionStyle: 'blur-reveal',
    tags: ['заголовок', 'светлая-тема', 'редакция', 'курсив', 'editorial', 'light', 'headline'],
    description: 'Контрастный белый экран с синим акцентом #1D63ED и курсивом Playfair Display.',
    whenToUse:
      'Выбирай для светлых аналитических роликов, разборов кейсов и премиального редакционного ритма.',
    avoidWhen: 'Не смешивай в одном кадре с тёмными неоновыми виджетами без явного перехода.',
    props: [
      {
        name: 'lines',
        type: 'React.ReactNode[]',
        required: true,
        description: 'Строки с выделением синим цветом и курсивом.',
      },
      {
        name: 'lt',
        type: 'number',
        required: true,
        description: 'Локальное время сцены в секундах.',
      },
    ],
    pairsWith: ['case-stepper-bar', 'aurora-dome-surface', 'sticky-rules-card'],
    sourceFile: 'src/components/motion/LightPrimitives.tsx',
    snippet: `<LightHeadline lines={['Проверяй диффы', <span className="text-[#1D63ED]">двумя моделями</span>, <span className="font-editorial italic">руками.</span>]} lt={lt} />`,
  },
  {
    id: 'chapter-keycap-hook',
    name: 'ChapterNumberHook',
    title: 'Хук-глава с 3D клавишей',
    group: 'typography',
    theme: 'dark',
    role: 'hook',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.5, 2.8],
    motionStyle: 'spring-pop',
    tags: ['глава', 'список', 'совет', '3d-клавиша', 'chapter', 'keycap', 'numbering'],
    description: 'Фирменный блок старта совета: объёмная синяя клавиша 1–5 + тезис.',
    whenToUse:
      'Используй как отбивку пунктов в роликах формата «5 советов», «3 ошибки», «4 правила».',
    avoidWhen: 'Не применяй для чисел > 9, чтобы цифра не теряла читаемость на клавише.',
    props: [
      { name: 'num', type: 'number', required: true, description: 'Номер совета или главы (1–5).' },
      {
        name: 'size',
        type: 'number',
        description: 'Размер 3D-клавиши в пикселях (по умолчанию 46).',
      },
    ],
    pairsWith: ['kinetic-dark-heading', 'checklist-card', 'command-chip-pill'],
    sourceFile: 'src/components/motion/Icons.tsx',
    snippet: `<div className="flex items-center gap-3"><BlueKeycapBadge num={2} size={46} /><span>не выкручивай</span></div>`,
  },
  {
    id: 'case-stepper-bar',
    name: 'CaseStepper',
    title: 'Прогресс-степпер 5 кейсов',
    group: 'typography',
    theme: 'light',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.0, 6.0],
    motionStyle: 'step-progress',
    tags: ['прогресс', 'степпер', 'шаги', 'кейсы', 'stepper', 'progress', 'light'],
    description: 'Интерактивный 5-шаговый индикатор кейсов с галочками и синей активной точкой.',
    whenToUse:
      'Закрепляй в верхней части экрана на протяжении многошагового разбора, чтобы зритель видел прогресс.',
    avoidWhen: 'Не ставь в одношаговых сценах и не сжимай меньше 220px по ширине.',
    props: [
      {
        name: 'activeCase',
        type: '1 | 2 | 3 | 4 | 5',
        required: true,
        description: 'Текущий активный шаг; предыдущие автоматически получают галочку.',
      },
    ],
    pairsWith: ['editorial-light-headline', 'neon-audit-card', 'folder-laser-scan'],
    sourceFile: 'src/components/motion/LightPrimitives.tsx',
    snippet: `<CaseStepper activeCase={3} />`,
  },
  {
    id: 'odometer-stat-callout',
    name: 'OdometerStat',
    title: 'Счётчик-одометр потерь / экономии',
    group: 'typography',
    theme: 'both',
    role: 'proof',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.0, 3.8],
    motionStyle: 'number-roll',
    tags: ['метрика', 'цифры', 'деньги', 'счётчик', 'одометр', 'kpi', 'stat', 'proof'],
    description: 'Плавный 120fps счётчик валюты или процентов с tabular-nums без дёргания ширины.',
    whenToUse:
      'Вставляй на кульминации, когда нужно показать экономию, выручку, потери бюджета или рост в цифрах.',
    avoidWhen: 'Не показывай одновременно больше 2 одометров — фокус зрителя рассыпается.',
    props: [
      {
        name: 'formatted',
        type: 'string',
        required: true,
        description: 'Отформатированное число с пробелами разрядов.',
      },
      { name: 'prefix', type: 'string', description: 'Префикс валюты или знака (−$, +, ×).' },
    ],
    pairsWith: ['pricing-flash-comparison', 'before-after-bars', 'live-metric-sparkline'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<div className="text-[44px] font-extrabold text-[#EF4444] tabular-nums">−\${formatted}</div>`,
  },
  {
    id: 'model-limit-card',
    name: 'ModelLimitCard',
    title: 'Карточка лимита модели (Glass)',
    group: 'cards',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.5],
    motionStyle: 'bar-fill',
    tags: ['лимиты', 'токены', 'карточка', 'claude', 'codex', 'glass', 'progress', 'ai'],
    description:
      'Спекулярная стеклянная карточка с бликом граней, бренд-иконкой и оранжевым баром.',
    whenToUse:
      'Показывай, когда речь идёт о расходе квоты, контекстного окна или нагрузки AI-модели.',
    avoidWhen:
      'Не перегружай мелкими подписями — оставь логотип, название модели и процент заполнения.',
    props: [
      {
        name: 'radius',
        type: 'number',
        description: 'Скругление GlassCard в пикселях (по умолчанию 24).',
      },
      {
        name: 'percent',
        type: 'number',
        required: true,
        description: 'Заполнение шкалы лимита (0..100).',
      },
      { name: 'tone', type: "'orange' | 'white'", description: 'Цвет индикатора прогресса.' },
    ],
    pairsWith: ['kinetic-dark-heading', 'effort-pill-selector', 'before-after-bars'],
    sourceFile: 'src/components/motion/Primitives.tsx',
    snippet: `<GlassCard radius={24} className="p-5"><ClaudeStarburstIcon size={30} /><ProgressTrack percent={88} tone="orange" /></GlassCard>`,
  },
  {
    id: 'neon-audit-card',
    name: 'AuditReportCard',
    title: 'Карточка отчёта аудита (Neon)',
    group: 'cards',
    theme: 'light',
    role: 'proof',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.5, 5.0],
    motionStyle: 'stagger-rows',
    tags: ['аудит', 'ошибки', 'отчёт', 'алерт', 'gemini', 'neon', 'audit', 'report'],
    description: 'Светлая карточка с логотипом Gemini/Neon и красными векторными алерт-строками.',
    whenToUse:
      'Идеальна для вывода найденных багов, рисков безопасности или проблемных пунктов аудита.',
    avoidWhen: 'Не используй для позитивных метрик — красные строки считываются как тревога.',
    props: [
      { name: 'title', type: 'string', required: true, description: 'Заголовок отчёта аудита.' },
      {
        name: 'alerts',
        type: 'string[]',
        required: true,
        description: 'Список 2–4 коротких обнаруженных проблем.',
      },
    ],
    pairsWith: ['case-stepper-bar', 'commit-heatmap-matrix', 'folder-laser-scan'],
    sourceFile: 'src/components/motion/LightPrimitives.tsx',
    snippet: `<div className="mg-light-card rounded-[20px] p-5"><NeonSparkleIcon size={22} /> ...</div>`,
  },
  {
    id: 'effort-pill-selector',
    name: 'EffortSelectorPill',
    title: 'Селектор усилия (low → max)',
    group: 'cards',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.2, 4.0],
    motionStyle: 'interactive-toggle',
    tags: ['усилие', 'настройка', 'переключатель', 'reasoning', 'effort', 'selector', 'cli'],
    description: 'Интерактивный переключатель глубины рассуждений агента со скользящей подсветкой.',
    whenToUse:
      'Ставь при объяснении режимов reasoning effort, качества генерации или пресетов производительности.',
    avoidWhen:
      'Не добавляй больше 5 уровней — строка выйдет за безопасные поля вертикального 9:16 кадра.',
    props: [
      {
        name: 'active',
        type: 'string',
        required: true,
        description: 'Активный уровень (например, "max").',
      },
      {
        name: 'levels',
        type: 'string[]',
        required: true,
        description: 'Массив 3–5 коротких уровней.',
      },
    ],
    pairsWith: ['command-chip-pill', 'model-limit-card', 'chapter-keycap-hook'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<EffortSelector active="max" levels={['low','medium','high','xhigh','max']} />`,
  },
  {
    id: 'checklist-card',
    name: 'ChecklistCard',
    title: 'Чек-лист с зелёными галочками',
    group: 'cards',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.8],
    motionStyle: 'sequential-check',
    tags: ['чеклист', 'галочки', 'план', 'шаги', 'checklist', 'tasks', 'verification'],
    description: 'Стеклянная карточка решений с поочерёдным появлением векторных галочек.',
    whenToUse:
      'Используй для фиксации правильного алгоритма действий, спецификации или итогов проверки.',
    avoidWhen:
      'Не вставляй больше 4 пунктов в одну карточку — зритель не успеет прочитать за 3 секунды.',
    props: [
      {
        name: 'rows',
        type: 'string[]',
        required: true,
        description: 'Список коротких пунктов чек-листа (3–4 строки).',
      },
      {
        name: 'completedCount',
        type: 'number',
        description: 'Сколько пунктов уже отмечены зелёной галочкой.',
      },
    ],
    pairsWith: ['chapter-keycap-hook', 'status-indicator-row', 'pixel-mascot-deck'],
    sourceFile: 'src/components/motion/Primitives.tsx',
    snippet: `<GlassCard radius={22} className="p-5 space-y-4">...<GreenCheckIcon size={24} /></GlassCard>`,
  },
  {
    id: 'before-after-bars',
    name: 'BeforeAfterComparison',
    title: 'Сравнение «было / стало»',
    group: 'cards',
    theme: 'dark',
    role: 'comparison',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.5],
    motionStyle: 'bar-shrink',
    tags: ['сравнение', 'было-стало', 'ускорение', 'экономия', 'before-after', 'bars', 'metric'],
    description: 'Горизонтальный график ускорения или экономии токенов с анимированным сжатием.',
    whenToUse:
      'Применяй, чтобы наглядно показать разницу во времени, цене или расходе токенов до и после оптимизации.',
    avoidWhen: 'Не используй для сравнения 4+ конкурентов — для этого бери BenchmarkBarRace.',
    props: [
      {
        name: 'beforePercent',
        type: 'number',
        required: true,
        description: 'Ширина полосы «было» (0..100).',
      },
      {
        name: 'afterPercent',
        type: 'number',
        required: true,
        description: 'Ширина полосы «стало» (0..100).',
      },
    ],
    pairsWith: ['odometer-stat-callout', 'pricing-flash-comparison', 'model-limit-card'],
    sourceFile: 'src/components/motion/Primitives.tsx',
    snippet: `<ProgressTrack percent={92} tone="orange" /> <ProgressTrack percent={20} tone="white" />`,
  },
  {
    id: 'sticky-rules-card',
    name: 'StickyRuleNotes',
    title: 'Карточка ответа + стикеры с замками',
    group: 'cards',
    theme: 'light',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.5, 4.5],
    motionStyle: 'tilt-cards',
    tags: ['правила', 'стикеры', 'безопасность', 'ограничения', 'anthropic', 'rules', 'notes'],
    description: 'Редакционная карточка с зачёркнутым тезисом и наклонными жёлтыми стикерами.',
    whenToUse:
      'Подходит для визуализации официального ответа компании, ограничений системного промпта или политики безопасности.',
    avoidWhen: 'Не размещай длинные абзацы внутри стикеров — максимум 2 слова на стикер.',
    props: [
      {
        name: 'header',
        type: 'string',
        required: true,
        description: 'Название источника ответа или правила.',
      },
      {
        name: 'rules',
        type: 'string[]',
        required: true,
        description: 'Массив ровно из 3 коротких правил.',
      },
    ],
    pairsWith: ['editorial-light-headline', 'neon-audit-card', 'aurora-dome-surface'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<div className="mg-light-card rounded-[20px] p-5"><ClaudeStarburstGlyph size={22} /> ...</div>`,
  },
  {
    id: 'status-indicator-row',
    name: 'StatusIndicator',
    title: 'Индикаторы состояния и матричный спиннер',
    group: 'cards',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.8, 3.5],
    motionStyle: 'matrix-pulse',
    tags: ['статус', 'спиннер', 'агент', 'загрузка', 'thinking', 'status', 'spinner', 'claude'],
    description: 'Коралловый/зелёный статус + фирменный 4×4 пиксельный спиннер Claude Code.',
    whenToUse:
      'Показывай момент размышления агента, ожидание ответа модели или бинарный статус «впустую / в норме».',
    avoidWhen: 'Не оставляй единственным объектом на длинной сцене > 4 сек без смены контекста.',
    props: [
      {
        name: 'time',
        type: 'number',
        required: true,
        description: 'Время в секундах для анимации MatrixSpinner.',
      },
      { name: 'label', type: 'string', required: true, description: 'Короткий текст статуса.' },
      {
        name: 'color',
        type: "'coral' | 'green'",
        description: 'Тон индикатора (предупреждение или норма).',
      },
    ],
    pairsWith: ['pixel-mascot-deck', 'checklist-card', 'command-chip-pill'],
    sourceFile: 'src/components/motion/Primitives.tsx',
    snippet: `<MatrixSpinner time={t} size={26} /> <StatusIndicator label="в норме" color="green" />`,
  },
  {
    id: 'mac-terminal-scanner',
    name: 'MacTerminalScanner',
    title: 'Терминал macOS + сканирующая лупа',
    group: 'code',
    theme: 'both',
    role: 'demo',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.5],
    motionStyle: 'orbital-scan',
    tags: ['терминал', 'код', 'сканер', 'аудит', 'macos', 'cli', 'terminal', 'scanner'],
    description: 'Тёмное окно терминала с цветными строками кода и плавной орбитой сканера.',
    whenToUse:
      'Используй при показе анализа кодовой базы, поиска уязвимостей или работы CLI-агента в проекте.',
    avoidWhen:
      'Не заменяй им реальный читаемый diff, если зрителю важно прочитать конкретную строку кода.',
    props: [
      {
        name: 'title',
        type: 'string',
        description: 'Название окна терминала (например, claude-code).',
      },
      { name: 't', type: 'number', required: true, description: 'Время анимации движения лупы.' },
    ],
    pairsWith: ['pr-diff-review', 'folder-laser-scan', 'command-chip-pill'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<div className="rounded-[18px] bg-[#14161B] p-5">...</div>`,
  },
  {
    id: 'pr-diff-review',
    name: 'PullRequestDiffCard',
    title: 'Карточка PR Diff + бейджи моделей',
    group: 'code',
    theme: 'dark',
    role: 'demo',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.5, 5.0],
    motionStyle: 'diff-highlight',
    tags: ['код', 'diff', 'pull-request', 'ревью', 'github', 'pr', 'code-review', 'ai'],
    description: 'Зелёные/красные diff-строки с бейджами независимого двойного ревью.',
    whenToUse:
      'Ставь при разборе конкретной правки кода, рефакторинга или двойного AI-ревью Pull Request.',
    avoidWhen: 'Не вставляй > 4 строк кода в карточку — мелкий шрифт не читается на смартфонах.',
    props: [
      {
        name: 'pr',
        type: 'string',
        required: true,
        description: 'Номер и заголовок Pull Request.',
      },
      {
        name: 'additions',
        type: 'string[]',
        required: true,
        description: 'Добавленные зелёные строки (+).',
      },
      {
        name: 'deletions',
        type: 'string[]',
        required: true,
        description: 'Удалённые красные строки (−).',
      },
    ],
    pairsWith: ['mac-terminal-scanner', 'commit-heatmap-matrix', 'notification-pop-stack'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<PullRequestDiffCard pr="PR #128" additions={[...]} deletions={[...]} />`,
  },
  {
    id: 'commit-heatmap-matrix',
    name: 'CommitHeatmapMatrix',
    title: 'Тепловая матрица коммитов',
    group: 'code',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.5, 4.5],
    motionStyle: 'grid-sweep',
    tags: ['коммиты', 'репозиторий', 'аномалии', 'матрица', 'heatmap', 'git', 'audit'],
    description: 'Сетка коммитов с подсветкой аномалий (#EF4444) для аудита репозитория.',
    whenToUse:
      'Отлично показывает масштаб проблемы в большом репозитории: сколько коммитов из сотен содержат баг.',
    avoidWhen: 'Не используй без итоговой подписи-счётчика внизу, иначе сетка выглядит абстрактно.',
    props: [
      {
        name: 'total',
        type: 'number',
        required: true,
        description: 'Общее число проанализированных коммитов.',
      },
      {
        name: 'flagged',
        type: 'number',
        required: true,
        description: 'Число коммитов с найденной аномалией.',
      },
    ],
    pairsWith: ['neon-audit-card', 'pr-diff-review', 'odometer-stat-callout'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<CommitHeatmap total={413} flagged={142} />`,
  },
  {
    id: 'command-chip-pill',
    name: 'CommandPillChip',
    title: 'Командный чип / файл-харнесс',
    group: 'code',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.5, 3.2],
    motionStyle: 'spring-pop',
    tags: ['команда', 'cli', 'конфиг', 'markdown', 'agents-md', 'slash-command', 'chip'],
    description: 'Компактные стеклянные плашки для команд (`/effort high`, `AGENTS.md`).',
    whenToUse:
      'Выделяй конкретную slash-команду CLI, флаг терминала или имя файла конфигурации (`CLAUDE.md`, `AGENTS.md`).',
    avoidWhen: 'Не вставляй длинные shell-скрипты в одну плашку — максимум 24 символа.',
    props: [
      {
        name: 'command',
        type: 'string',
        required: true,
        description: 'Текст CLI-команды или имя файла.',
      },
      {
        name: 'icon',
        type: 'React.ReactNode',
        description: 'Иконка инструмента слева от команды.',
      },
    ],
    pairsWith: ['effort-pill-selector', 'chapter-keycap-hook', 'mac-terminal-scanner'],
    sourceFile: 'src/components/motion/Primitives.tsx',
    snippet: `<GlassCard radius={999} className="px-4 py-2 flex items-center gap-2"><ClaudeStarburstIcon size={22} /><span>/effort high</span></GlassCard>`,
  },
  {
    id: 'folder-laser-scan',
    name: 'FolderLaserScanStrip',
    title: 'Папки проектов + лазерный сканер',
    group: 'code',
    theme: 'light',
    role: 'demo',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.2, 4.0],
    motionStyle: 'laser-sweep',
    tags: ['папки', 'проекты', 'сканирование', 'репозитории', 'folders', 'scan', 'laser'],
    description: 'Три карточки репозиториев с 3D папками под проходящим голубым лазерным лучом.',
    whenToUse:
      'Показывай индексацию монорепозитория, проверку сразу нескольких проектов или поиск по контексту.',
    avoidWhen: 'Не добавляй больше 4 папок в ряд — подписи начнут обрезаться.',
    props: [
      {
        name: 'folders',
        type: 'string[]',
        required: true,
        description: 'Названия 3 репозиториев или модулей.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время сцены для прохода лазерного луча.',
      },
    ],
    pairsWith: ['neon-audit-card', 'case-stepper-bar', 'mac-terminal-scanner'],
    sourceFile: 'src/components/motion/Icons.tsx',
    snippet: `<FolderLaserScanStrip folders={['team-a/app', 'team-b/ml', 'team-c/game']} t={lt} />`,
  },
  {
    id: 'aurora-dome-surface',
    name: 'AuroraDome',
    title: 'Светящаяся плазменная дуга (3 тона)',
    group: 'surfaces',
    theme: 'light',
    role: 'transition',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.0, 8.0],
    motionStyle: 'ambient-caustics',
    tags: ['фон', 'купол', 'аврора', 'плазма', 'подложка', 'surface', 'backdrop', 'aurora'],
    description: 'Фирменный купол из Video 2 с каустикой: переключение blue / violet / teal.',
    whenToUse:
      'Ставь как нижнюю световую подложку сцены в светлых роликах, меняя тон между главами (blue → violet → teal).',
    avoidWhen:
      'Не ставь поверх него низкоконтрастный серый текст — используй белый текст или белые карточки.',
    props: [
      {
        name: 'tone',
        type: "'blue' | 'violet' | 'teal'",
        required: true,
        description: 'Цветовая палитра купола.',
      },
      { name: 't', type: 'number', required: true, description: 'Время анимации световых бликов.' },
      {
        name: 'heightPct',
        type: 'number',
        description: 'Высота дуги в процентах кадра (обычно 50–65).',
      },
    ],
    pairsWith: ['editorial-light-headline', 'neon-audit-card', 'telegram-outro-cta'],
    sourceFile: 'src/components/motion/LightPrimitives.tsx',
    snippet: `<AuroraDome tone="blue" t={t} heightPct={55}>{children}</AuroraDome>`,
  },
  {
    id: 'pixel-mascot-deck',
    name: 'PixelMascot',
    title: 'Пиксельный маскот Clawd (7 поз)',
    group: 'surfaces',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.5, 4.5],
    motionStyle: 'pixel-bob',
    tags: ['маскот', 'персонаж', 'clawd', 'claude-code', 'пиксель-арт', 'mascot', 'agent'],
    description:
      'Все 7 анимационных состояний агента: laptop, thinking, magnifier, checker, visor, question, wrench.',
    whenToUse:
      'Добавляй рядом с тезисом про AI-агента, чтобы очеловечить сцену: thinking (думает), magnifier (ищет баг), wrench (чинит).',
    avoidWhen: 'Не масштабируй с дробным blur — держи чёткий пиксельный рендер.',
    props: [
      {
        name: 'variant',
        type: "'laptop' | 'thinking' | 'magnifier' | 'checker' | 'visor' | 'question' | 'wrench'",
        required: true,
        description: 'Эмоция / действие маскота.',
      },
      {
        name: 'time',
        type: 'number',
        required: true,
        description: 'Время анимации покачивания и моргания.',
      },
      { name: 'size', type: 'number', description: 'Ширина спрайта в пикселях.' },
    ],
    pairsWith: ['status-indicator-row', 'checklist-card', 'model-limit-card'],
    sourceFile: 'src/components/motion/PixelMascot.tsx',
    snippet: `<PixelMascot variant="laptop" time={t} size={120} />`,
  },
  {
    id: 'gpu-waveform-monitor',
    name: 'GpuWaveformMonitor',
    title: 'Монитор GPU: 6-лопастные кулеры + ЭКГ',
    group: 'surfaces',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [2.2, 4.5],
    motionStyle: 'fan-spin',
    tags: ['gpu', 'видеокарта', 'железо', 'нагрузка', 'инференс', 'nvidia', 'hardware', 'waveform'],
    description: 'Вращающиеся 6-лопастные вентиляторы видеокарт и зелёный график загрузки.',
    whenToUse:
      'Иллюстрируй темы про вычислительные кластеры, простой GPU, локальный запуск LLM или инференс.',
    avoidWhen: 'Не используй для софтовых UI-демо, где нет речи про железо или производительность.',
    props: [
      {
        name: 'idlePct',
        type: 'number',
        required: true,
        description: 'Процент простоя или загрузки GPU.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время вращения кулеров (120 fps).',
      },
    ],
    pairsWith: ['live-metric-sparkline', 'odometer-stat-callout', 'before-after-bars'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<GpuWaveformMonitor idlePct={74} t={t} />`,
  },
  {
    id: 'telegram-outro-cta',
    name: 'TelegramChannelOutro',
    title: 'Финал-подписка на Telegram-канал',
    group: 'surfaces',
    theme: 'light',
    role: 'outro',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.5],
    motionStyle: 'spring-pop',
    tags: ['финал', 'подписка', 'telegram', 'cta', 'аутро', 'outro', 'channel'],
    description: 'Аватар с белым кольцом, официальный бейдж Telegram и кнопка подписки.',
    whenToUse:
      'Ставь на финальные 2.5–4 секунды ролика для призыва подписаться на Telegram-канал автора.',
    avoidWhen: 'Не ставь в начале видео до того, как зритель получил пользу.',
    props: [
      { name: 'avatarSrc', type: 'string', required: true, description: 'Путь к аватару канала.' },
      { name: 'name', type: 'string', required: true, description: 'Название Telegram-канала.' },
      { name: 'handle', type: 'string', required: true, description: 'Юзернейм канала (@handle).' },
    ],
    pairsWith: ['aurora-dome-surface', 'transition-wipe-deck', 'notification-pop-stack'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<TelegramChannelOutro avatarSrc={AVATAR} name="Алексеев | ИИ-дирижер" handle="@alekseev_ai_products" />`,
  },
  {
    id: 'leader-quote-card',
    name: 'LeaderQuoteCard',
    title: 'Карточка цитаты IT-лидера (с фото)',
    group: 'graphics',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [3.0, 5.5],
    motionStyle: 'card-reveal',
    tags: ['цитата', 'портрет', 'спикер', 'лидер', 'wikimedia', 'quote', 'person', 'authority'],
    description:
      'Редакционная карточка цитаты с реальным портретом Wikimedia, ролью и быстрым переключением спикера.',
    whenToUse:
      'Вставляй, когда подкрепляешь тезис прямой цитатой CEO или исследователя из базы 101 личности.',
    avoidWhen:
      'Не выдумывай цитаты — всегда используй проверенную реплику и короткий текст до 120 символов.',
    props: [
      {
        name: 'avatar',
        type: 'string',
        required: true,
        description: 'Путь к портрету из /assets/leaders/.',
      },
      { name: 'name', type: 'string', required: true, description: 'Имя спикера.' },
      { name: 'role', type: 'string', required: true, description: 'Должность и компания.' },
      {
        name: 'quote',
        type: 'string',
        required: true,
        description: 'Короткая подтверждённая цитата.',
      },
    ],
    pairsWith: ['leader-versus-duel', 'social-post-embed', 'breaking-news-ticker'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<LeaderQuoteCard avatar="/assets/leaders/sam-altman.jpg" name="Сэм Альтман" role="CEO, OpenAI" quote="«Агенты становятся автономными инженерами.»" />`,
  },
  {
    id: 'vs-battle-split',
    name: 'VsBattleSplit',
    title: 'Экран сравнения «VS Battle Split»',
    group: 'graphics',
    theme: 'dark',
    role: 'comparison',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.0, 4.0],
    motionStyle: 'pulse-center',
    tags: ['сравнение', 'vs', 'батл', 'модели', 'сплит', 'comparison', 'versus', 'split'],
    description:
      'Динамический сплит-кадр противостояния моделей/инструментов с пульсирующим швом VS.',
    whenToUse:
      'Ставь как открывающий кадр сравнения двух моделей, IDE, ОС или соцсетей («Claude vs Codex»).',
    avoidWhen:
      'Не используй для 3+ участников — в таком случае бери BenchmarkBarRace или GlobalTechHubRadar.',
    props: [
      {
        name: 'left',
        type: '{ name: string; icon: string }',
        required: true,
        description: 'Левый участник и путь к официальному SVG.',
      },
      {
        name: 'right',
        type: '{ name: string; icon: string }',
        required: true,
        description: 'Правый участник и путь к официальному SVG.',
      },
    ],
    pairsWith: ['benchmark-bar-race', 'leader-versus-duel', 'before-after-bars'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<VsBattleSplit left={{ name: 'Claude', icon: '/assets/lobe-icons/claude-color.svg' }} right={{ name: 'Codex', icon: '/assets/lobe-icons/codex-color.svg' }} />`,
  },
  {
    id: 'kinetic-callout-arrow',
    name: 'KineticCalloutArrow',
    title: 'Рисованная стрелка и маркер-выделение',
    group: 'graphics',
    theme: 'light',
    role: 'callout',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.5, 3.0],
    motionStyle: 'stroke-draw',
    tags: ['стрелка', 'маркер', 'акцент', 'выделение', 'обводка', 'callout', 'arrow', 'highlight'],
    description:
      'Анимированная SVG-стрелка с отрисовкой stroke-dashoffset и обводкой важного тезиса.',
    whenToUse:
      'Привлекай взгляд зрителя к ключевой цифре, ошибке или главному инсайту на светлом экране.',
    avoidWhen: 'Не используй одновременно с 3+ другими акцентами — потеряется главный фокус.',
    props: [
      {
        name: 'label',
        type: 'string',
        required: true,
        description: 'Короткий выделяемый тезис (2–3 слова).',
      },
      {
        name: 'progress',
        type: 'number',
        required: true,
        description: 'Прогресс отрисовки стрелки (0..1).',
      },
      { name: 'color', type: 'string', description: 'HEX-цвет стрелки (по умолчанию #EF4444).' },
    ],
    pairsWith: ['editorial-light-headline', 'odometer-stat-callout', 'screen-focus-spotlight'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<KineticCalloutArrow label="главный инсайт" progress={p} color="#EF4444" />`,
  },
  {
    id: 'breaking-news-ticker',
    name: 'BreakingNewsTicker',
    title: 'Нижняя титр-плашка новостей (Lower Third)',
    group: 'graphics',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [3.0, 6.0],
    motionStyle: 'scroll-ticker',
    tags: ['новости', 'титр', 'бегущая-строка', 'live', 'lower-third', 'news', 'ticker'],
    description: 'Эфирная новостная плашка с индикатором LIVE и плавной бегущей строкой 120 fps.',
    whenToUse: 'Используй в новостных дайджестах ИИ и релизных роликах как нижний эфирный титр.',
    avoidWhen: 'Не перекрывай ею нижние караоке-субтитры в Reels 9:16 — разнеси их по высоте.',
    props: [
      {
        name: 'badge',
        type: 'string',
        required: true,
        description: 'Короткий бейдж (LIVE, СРОЧНО, РЕЛИЗ).',
      },
      {
        name: 'headline',
        type: 'string',
        required: true,
        description: 'Заголовок новости в одну строку.',
      },
      {
        name: 'ticker',
        type: 'string',
        required: true,
        description: 'Текст непрерывной бегущей строки.',
      },
    ],
    pairsWith: ['leader-quote-card', 'social-post-embed', 'ai-release-timeline'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<BreakingNewsTicker badge="СРОЧНО" headline="Вышел Claude 4 + MCP 2.0" ticker="OPENAI · ANTHROPIC · NVIDIA" />`,
  },
  {
    id: 'node-data-flow',
    name: 'NodeDataFlow',
    title: 'Схема потоков данных (Agent Pipeline)',
    group: 'graphics',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9'],
    durationSec: [3.0, 5.5],
    motionStyle: 'dash-flow',
    tags: ['пайплайн', 'архитектура', 'схема', 'поток', 'агенты', 'mcp', 'pipeline', 'diagram'],
    description: 'Узлы пайплайна с движущимися светящимися импульсами по SVG-кривым Безье.',
    whenToUse:
      'Объясняй архитектуру мультиагентной системы, цепочку Prompt → LLM → MCP → Deploy или интеграции API.',
    avoidWhen: 'Не ставь больше 5 узлов на один мобильный экран 9:16 — разбей на 2 сцены.',
    props: [
      {
        name: 'nodes',
        type: 'string[]',
        required: true,
        description: 'Названия этапов пайплайна.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время движения световых импульсов по кривым.',
      },
    ],
    pairsWith: ['floating-icon-orbit', 'mac-terminal-scanner', 'command-chip-pill'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<NodeDataFlow nodes={['Prompt', 'Claude', 'MCP', 'Prod']} t={lt} />`,
  },
  {
    id: 'notification-pop-stack',
    name: 'NotificationPopStack',
    title: 'Стек push-уведомлений (TG / Slack / Discord)',
    group: 'graphics',
    theme: 'dark',
    role: 'hook',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.2, 4.2],
    motionStyle: 'cascade-pop',
    tags: [
      'уведомления',
      'пуши',
      'мессенджеры',
      'telegram',
      'slack',
      'discord',
      'notifications',
      'hook',
    ],
    description:
      'Всплывающие стеклянные нотификации мессенджеров с каскадным входом для интро-хуков.',
    whenToUse:
      'Отличный динамичный хук для показа шквала новостей, алертов продакшена или событий команды.',
    avoidWhen: 'Не показывай больше 3 уведомлений одновременно, чтобы текст оставался крупным.',
    props: [
      {
        name: 'items',
        type: 'Array<{ app: string; title: string; body: string }>',
        required: true,
        description: 'Массив 2–3 уведомлений с иконкой мессенджера.',
      },
    ],
    pairsWith: ['chat-bubble-sequence', 'iphone-dynamic-island', 'sfx-whoosh-cue-strip'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<NotificationPopStack items={[{ app: 'telegram', title: 'Новый релиз', body: 'Вышла модель 120fps' }]} />`,
  },
  {
    id: 'social-post-embed',
    name: 'SocialPostEmbed',
    title: 'Карточка поста X / соцсети (с галочкой)',
    group: 'graphics',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [3.0, 5.5],
    motionStyle: 'card-reveal',
    tags: ['пост', 'твит', 'соцсети', 'x', 'пруф', 'скриншот', 'social', 'embed'],
    description:
      'Официальный макет твита/поста с портретом автора, логотипом X и метриками охватов.',
    whenToUse:
      'Показывай анонс модели, вирусный пост разработчика или подтверждение новости из X / соцсетей.',
    avoidWhen: 'Не вставляй простыню текста > 160 символов — сокращай до ключевой мысли поста.',
    props: [
      { name: 'avatar', type: 'string', required: true, description: 'Путь к фото автора.' },
      { name: 'name', type: 'string', required: true, description: 'Имя автора.' },
      { name: 'handle', type: 'string', required: true, description: 'Никнейм (@handle).' },
      { name: 'body', type: 'string', required: true, description: 'Текст поста.' },
    ],
    pairsWith: ['leader-quote-card', 'breaking-news-ticker', 'live-social-poll'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<SocialPostEmbed avatar="/assets/leaders/andrej-karpathy.png" name="Andrej Karpathy" handle="@karpathy" body="..." />`,
  },
  {
    id: 'cursor-click-shortcut',
    name: 'CursorClickShortcut',
    title: 'Клик курсора macOS + риппл + хоткей ⌘K',
    group: 'graphics',
    theme: 'dark',
    role: 'demo',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [1.8, 3.2],
    motionStyle: 'cursor-click',
    tags: ['курсор', 'клик', 'хоткей', 'кнопка', 'туториал', 'cursor', 'shortcut', 'cta'],
    description:
      'Анимация наведения и клика курсора по CTA-кнопке с расходящимся импульсом и клавишами.',
    whenToUse:
      'Показывай ключевое действие пользователя в интерфейсе или запуск функции по горячей клавише.',
    avoidWhen:
      'Не используй без короткой подписи кнопки — жест клика должен вести к понятному действию.',
    props: [
      {
        name: 'cta',
        type: 'string',
        required: true,
        description: 'Текст кнопки, по которой кликает курсор.',
      },
      {
        name: 'hotkey',
        type: 'string',
        description: 'Комбинация клавиш под кнопкой (например, ⌘K).',
      },
      { name: 't', type: 'number', required: true, description: 'Время цикла движения и клика.' },
    ],
    pairsWith: ['screen-focus-spotlight', 'browser-url-reveal', 'macos-dock-stage'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<CursorClickShortcut cta="Run Agent" hotkey="⌘K" t={lt} />`,
  },
  {
    id: 'voiceover-waveform',
    name: 'VoiceoverWaveform',
    title: 'Аудио-волна озвучки и таймкод (120 fps)',
    group: 'graphics',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 6.0],
    motionStyle: 'audio-bars',
    tags: ['аудио', 'голос', 'озвучка', 'подкаст', 'спектр', 'waveform', 'voiceover', 'audio'],
    description:
      'Живой 24-полосный спектр для закадрового голоса, подкастов и подсвеченных реплик.',
    whenToUse:
      'Ставь во время голосовой вставки, интервью, аудио-комментария или демонстрации голосового ИИ.',
    avoidWhen: 'Не накладывай прямо на лицо спикера — размещай в нижней трети кадра.',
    props: [
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время сцены для плавного спектра 120 fps.',
      },
      {
        name: 'speaker',
        type: 'string',
        required: true,
        description: 'Подпись дорожки или спикера.',
      },
      { name: 'active', type: 'boolean', description: 'Включает/приглушает амплитуду спектра.' },
    ],
    pairsWith: ['karaoke-reels-captions', 'sfx-whoosh-cue-strip', 'leader-quote-card'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<VoiceoverWaveform t={lt} speaker="Озвучка · RU" active />`,
  },
  {
    id: 'benchmark-bar-race',
    name: 'BenchmarkBarRace',
    title: 'График-рейтинг моделей (Benchmark Race)',
    group: 'graphics',
    theme: 'dark',
    role: 'comparison',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.8, 5.0],
    motionStyle: 'bar-race',
    tags: ['бенчмарк', 'рейтинг', 'график', 'сравнение', 'модели', 'benchmark', 'chart', 'ranking'],
    description:
      'Анимированный столбчатый рейтинг с официальными SVG-логотипами Claude, OpenAI, Gemini и DeepSeek.',
    whenToUse:
      'Показывай результаты тестов SWE-bench, LiveCodeBench, скорости токенов или рейтинги 3–5 моделей.',
    avoidWhen:
      'Всегда указывай реальное название метрики и источник бенчмарка, не выдумывай баллы.',
    props: [
      {
        name: 'metric',
        type: 'string',
        required: true,
        description: 'Название бенчмарка или метрики.',
      },
      {
        name: 'items',
        type: 'Array<{ name: string; value: number; icon?: string }>',
        required: true,
        description: 'Отсортированный список 3–5 участников.',
      },
    ],
    pairsWith: ['vs-battle-split', 'live-metric-sparkline', 'before-after-bars'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<BenchmarkBarRace metric="Coding Score" items={[{ name: 'Claude', value: 94 }, ...]} />`,
  },
  {
    id: 'stage-backdrop-presets',
    name: 'StageBackdropPresets',
    title: '4 готовых фона сцены (Backdrop Kit)',
    group: 'graphics',
    theme: 'both',
    role: 'transition',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.0, 10.0],
    motionStyle: 'static-backdrop',
    tags: ['фон', 'подложка', 'сетка', 'градиент', 'backdrop', 'background', 'theme', 'stage'],
    description:
      'Набор стандартных подложек 9:16 и 16:9: Dark Grid, Neon Mesh, Warm Ember, Editorial Paper.',
    whenToUse:
      'Используй как базовый нижний слой сцены, чтобы выдерживать единую цветовую кодировку всего ролика.',
    avoidWhen: 'Не меняй фон на каждом предложении — держи один пресет на целую смысловую главу.',
    props: [
      {
        name: 'preset',
        type: "'grid' | 'mesh' | 'ember' | 'paper'",
        required: true,
        description: 'Выбранный визуальный пресет фона.',
      },
    ],
    pairsWith: ['transition-wipe-deck', 'kinetic-dark-heading', 'editorial-light-headline'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<StageBackdrop preset="neon-mesh" />`,
  },
  {
    id: 'floating-icon-orbit',
    name: 'FloatingIconOrbit',
    title: 'Орбита экосистемы AI-инструментов',
    group: 'graphics',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 5.0],
    motionStyle: 'orbital',
    tags: ['экосистема', 'орбита', 'интеграции', 'иконки', 'стек', 'orbit', 'ecosystem', 'icons'],
    description:
      'Плавное орбитальное вращение 3D-бейджей Claude, Codex, Gemini, Cursor, MCP и Telegram вокруг ядра.',
    whenToUse:
      'Визуализируй центральную платформу и 4–6 сервисов/плагинов, которые интегрируются вокруг неё.',
    avoidWhen:
      'Не вешай больше 6 сателлитов на одну орбиту — иконки начнут наезжать друг на друга.',
    props: [
      {
        name: 'centerIcon',
        type: 'string',
        required: true,
        description: 'Путь к центральному официальному SVG.',
      },
      {
        name: 'satellites',
        type: 'string[]',
        required: true,
        description: 'Массив 4–6 путей к окружающим иконкам.',
      },
      { name: 't', type: 'number', required: true, description: 'Время вращения по орбите.' },
    ],
    pairsWith: ['node-data-flow', 'apple-keynote-bento', 'global-tech-hub-radar'],
    sourceFile: 'src/components/studio/StandardComponentsKit.tsx',
    snippet: `<FloatingIconOrbit centerIcon="/assets/lobe-icons/claude-color.svg" satellites={[...]} t={lt} />`,
  },
  {
    id: 'iphone-dynamic-island',
    name: 'IPhoneDynamicIsland',
    title: 'iPhone 16 Pro + Dynamic Island',
    group: 'devices',
    theme: 'dark',
    role: 'demo',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.8],
    motionStyle: 'island-expand',
    tags: ['iphone', 'ios', 'apple', 'смартфон', 'мокап', 'dynamic-island', 'mobile', 'device'],
    description:
      'Мокап экрана iOS с живым раскрытием Dynamic Island и реальными иконками Apple/AI в доке.',
    whenToUse:
      'Показывай мобильные AI-приложения, голосовой режим, iOS-фичи Apple или мобильные уведомления.',
    avoidWhen: 'Не перегружай экран iPhone мелким текстом — держи фокус на Dynamic Island и доке.',
    props: [
      {
        name: 'title',
        type: 'string',
        required: true,
        description: 'Название активности в Dynamic Island.',
      },
      {
        name: 'status',
        type: 'string',
        required: true,
        description: 'Короткий статус активности.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время плавного раскрытия острова.',
      },
    ],
    pairsWith: ['notification-pop-stack', 'chat-bubble-sequence', 'apple-keynote-bento'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<IPhoneDynamicIsland title="ChatGPT Voice" status="Live 120fps" t={lt} />`,
  },
  {
    id: 'macos-dock-stage',
    name: 'MacOsDockStage',
    title: 'Рабочий стол macOS + волна дока',
    group: 'devices',
    theme: 'dark',
    role: 'demo',
    aspectRatios: ['16:9', '9:16', '1:1'],
    durationSec: [2.5, 5.0],
    motionStyle: 'dock-wave',
    tags: ['macos', 'apple', 'десктоп', 'док', 'приложения', 'desktop', 'dock', 'device'],
    description:
      'Сцена macOS Sequoia со стеклянным доком и плавной волной масштабирования официальных иконок.',
    whenToUse:
      'Используй при обзоре десктопного стека разработчика, macOS-приложений или локальных AI-клиентов.',
    avoidWhen:
      'Не ставь больше 7 иконок в док — на вертикальном экране 9:16 волна обрежется по краям.',
    props: [
      {
        name: 'apps',
        type: 'string[]',
        required: true,
        description: 'Список 5–6 ключей иконок приложений для дока.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время пробега волны масштабирования.',
      },
    ],
    pairsWith: ['cursor-click-shortcut', 'apple-keynote-bento', 'mac-terminal-scanner'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<MacOsDockStage apps={['macos','safari','xcode','claude','chatgpt']} t={lt} />`,
  },
  {
    id: 'linux-neofetch-terminal',
    name: 'LinuxNeofetchCard',
    title: 'Linux Neofetch / Fastfetch экран',
    group: 'devices',
    theme: 'dark',
    role: 'demo',
    aspectRatios: ['16:9', '9:16', '1:1'],
    durationSec: [2.5, 5.0],
    motionStyle: 'distro-cycle',
    tags: ['linux', 'arch', 'ubuntu', 'nixos', 'fedora', 'терминал', 'neofetch', 'fastfetch', 'os'],
    description:
      'Терминальная карточка Linux-системы с автопереключением дистрибутивов (Arch, Ubuntu, NixOS, Fedora).',
    whenToUse:
      'Вставляй в ролики про Linux, серверную инфраструктуру, self-hosted ИИ, dotfiles и open-source окружения.',
    avoidWhen:
      'Не используй в роликах чисто про iOS/macOS, если нет прямого сравнения операционных систем.',
    props: [
      {
        name: 'distro',
        type: "'arch' | 'ubuntu' | 'nixos' | 'fedora'",
        required: true,
        description: 'Отображаемый дистрибутив Linux.',
      },
      { name: 'kernel', type: 'string', description: 'Версия ядра.' },
      {
        name: 'wm',
        type: 'string',
        description: 'Оконный менеджер или DE (Hyprland, GNOME, KDE).',
      },
    ],
    pairsWith: ['mac-terminal-scanner', 'command-chip-pill', 'macos-dock-stage'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<LinuxNeofetchCard distro="arch" kernel="6.12-zen" wm="Hyprland" />`,
  },
  {
    id: 'apple-keynote-bento',
    name: 'AppleKeynoteBento',
    title: 'Спек-сетка Apple Keynote (Bento Grid)',
    group: 'devices',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['16:9', '9:16', '1:1'],
    durationSec: [3.0, 5.5],
    motionStyle: 'shimmer-sweep',
    tags: [
      'бенто',
      'характеристики',
      'презентация',
      'apple',
      'keynote',
      'bento',
      'specs',
      'summary',
    ],
    description:
      'Фирменный презентационный Bento-слайд для сравнения характеристик чипов, моделей или тарифов.',
    whenToUse:
      'Отличный слайд-резюме ключевых цифр релиза (FPS, ускорение, список поддерживаемых экосистем) в стиле Apple Keynote.',
    avoidWhen:
      'Не пихай > 4 ячеек в Bento-сетку на экране смартфона — каждая ячейка должна читаться за секунду.',
    props: [
      {
        name: 'items',
        type: 'Array<{ value: string; label: string }>',
        required: true,
        description: 'Ключевые показатели для плиток Bento.',
      },
    ],
    pairsWith: ['iphone-dynamic-island', 'macos-dock-stage', 'floating-icon-orbit'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<AppleKeynoteBento items={[{ value: '120fps', label: 'Motion Engine' }, ...]} />`,
  },
  {
    id: 'browser-url-reveal',
    name: 'BrowserUrlReveal',
    title: 'Адресная строка браузера + набор URL',
    group: 'devices',
    theme: 'light',
    role: 'demo',
    aspectRatios: ['16:9', '9:16', '1:1'],
    durationSec: [2.2, 4.0],
    motionStyle: 'typewriter-url',
    tags: ['браузер', 'ссылка', 'сайт', 'url', 'chrome', 'демо', 'browser', 'web'],
    description:
      'Анимация ввода домена в адресную строку с прогрессом загрузки для обзоров сервисов.',
    whenToUse:
      'Показывай переход на сайт инструмента, документацию или веб-приложение в начале обзора сервиса.',
    avoidWhen:
      'Не используй длинные URL с query-параметрами — оставляй чистый короткий домен и путь.',
    props: [
      {
        name: 'url',
        type: 'string',
        required: true,
        description: 'Короткий домен/путь без https://.',
      },
      {
        name: 'progress',
        type: 'number',
        required: true,
        description: 'Прогресс набора и загрузки страницы (0..1).',
      },
    ],
    pairsWith: ['cursor-click-shortcut', 'screen-focus-spotlight', 'editorial-light-headline'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<BrowserUrlReveal url="chatgpt.com/codex" progress={p} />`,
  },
  {
    id: 'chat-bubble-sequence',
    name: 'ChatBubbleSequence',
    title: 'Диалог в мессенджере (iMessage / TG)',
    group: 'graphics',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.8, 5.0],
    motionStyle: 'message-cascade',
    tags: ['чат', 'диалог', 'мессенджер', 'сообщения', 'промпт', 'chat', 'imessage', 'telegram'],
    description:
      'Живая последовательность сообщений с индикатором набора «печатает…» для сторителлинга.',
    whenToUse:
      'Используй для диалога «вопрос пользователя → ответ ИИ» или переписки команды в сторителлинге.',
    avoidWhen:
      'Не делай реплики длиннее 2 строк, иначе зритель не успеет прочитать до появления следующего пузыря.',
    props: [
      {
        name: 'messages',
        type: "Array<{ side: 'in' | 'out'; text: string }>",
        required: true,
        description: 'Последовательность 2–3 коротких сообщений.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Локальное время каскадного появления.',
      },
    ],
    pairsWith: ['notification-pop-stack', 'iphone-dynamic-island', 'karaoke-reels-captions'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<ChatBubbleSequence messages={[{ side: 'in', text: 'Собрал ролик?' }, { side: 'out', text: 'Да, 120fps!' }]} t={lt} />`,
  },
  {
    id: 'ai-release-timeline',
    name: 'AiReleaseTimeline',
    title: 'Таймлайн релизов ИИ (2023 → 2026)',
    group: 'graphics',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['16:9', '9:16'],
    durationSec: [3.0, 5.5],
    motionStyle: 'timeline-sweep',
    tags: ['таймлайн', 'история', 'релизы', 'хронология', 'годы', 'timeline', 'roadmap', 'ai'],
    description:
      'Горизонтальная хронология ключевых релизов моделей с официальными SVG-логотипами и бегущим маркером.',
    whenToUse:
      'Показывай эволюцию технологии по годам/месяцам или дорожную карту обновлений продукта.',
    avoidWhen:
      'Не размещай больше 4 вех на одной горизонтальной полосе в вертикальном формате 9:16.',
    props: [
      {
        name: 'milestones',
        type: 'Array<{ year: string; label: string; icon?: string }>',
        required: true,
        description: 'Массив ровно из 4 ключевых вех.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время заполнения шкалы хронологии.',
      },
    ],
    pairsWith: ['breaking-news-ticker', 'benchmark-bar-race', 'global-tech-hub-radar'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<AiReleaseTimeline milestones={[{ year: '2023', label: 'GPT-4' }, ...]} t={lt} />`,
  },
  {
    id: 'pricing-flash-comparison',
    name: 'PricingFlashCard',
    title: 'Вспышка цены / экономии (API vs Pro)',
    group: 'cards',
    theme: 'dark',
    role: 'comparison',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.0, 3.8],
    motionStyle: 'badge-pulse',
    tags: ['цена', 'тариф', 'экономия', 'api', 'скидка', 'pricing', 'cost', 'savings'],
    description:
      'Контрастный блок сравнения стоимости подписки или API с зачёркиванием старой цены.',
    whenToUse:
      'Показывай резкое снижение стоимости токенов, переход на выгодный тариф или сравнение цены двух сервисов.',
    avoidWhen:
      'Не выдумывай цены — бери реальный прайс сервиса или явно подписывай, что это расчётный пример.',
    props: [
      {
        name: 'oldPrice',
        type: 'string',
        required: true,
        description: 'Зачёркнутая исходная цена.',
      },
      { name: 'newPrice', type: 'string', required: true, description: 'Новая итоговая цена.' },
      {
        name: 'badge',
        type: 'string',
        required: true,
        description: 'Акцентная дельта (например, −90%).',
      },
    ],
    pairsWith: ['odometer-stat-callout', 'before-after-bars', 'live-metric-sparkline'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<PricingFlashCard oldPrice="$200" newPrice="$20" badge="−90%" />`,
  },
  {
    id: 'karaoke-reels-captions',
    name: 'KaraokeReelsCaptions',
    title: 'Караоке-субтитры Reels / Shorts',
    group: 'typography',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['9:16', '1:1'],
    durationSec: [2.0, 10.0],
    motionStyle: 'word-pop',
    tags: ['субтитры', 'караоке', 'reels', 'shorts', 'tiktok', 'captions', 'subtitles', '120fps'],
    description:
      'Пословная подсветка активного слова с упругим pop-эффектом для вертикальных видео 9:16.',
    whenToUse:
      'Ставь поверх динамичной речи в Reels/Shorts/TikTok, чтобы удерживать внимание при просмотре без звука.',
    avoidWhen:
      'Не выводи больше 5–6 слов на один экран и не опускай в нижние 18% (там интерфейс Reels).',
    props: [
      {
        name: 'words',
        type: 'string[]',
        required: true,
        description: 'Фраза из 4–6 слов для пословной подсветки.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время синхронизации активного слова.',
      },
    ],
    pairsWith: ['voiceover-waveform', 'chat-bubble-sequence', 'transition-wipe-deck'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<KaraokeReelsCaptions words={['Собери', 'ролик', 'в', '120 fps', 'быстро']} t={lt} />`,
  },
  {
    id: 'live-metric-sparkline',
    name: 'LiveMetricSparkline',
    title: 'График роста / акций (Live Sparkline)',
    group: 'cards',
    theme: 'dark',
    role: 'proof',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.4, 4.5],
    motionStyle: 'stroke-draw',
    tags: ['график', 'рост', 'тренд', 'метрики', 'акции', 'sparkline', 'chart', 'growth'],
    description:
      'Анимированный векторный график роста с заливкой градиентом и светящейся точкой тренда.',
    whenToUse:
      'Подтверждай тезис о взрывном росте аудитории, трафика, капитализации или потребления токенов.',
    avoidWhen:
      'Не рисуй растущую кривую для падающих метрик — направление линии должно совпадать со смыслом дельты.',
    props: [
      { name: 'label', type: 'string', required: true, description: 'Название метрики.' },
      {
        name: 'delta',
        type: 'string',
        required: true,
        description: 'Изменение в процентах (+342%).',
      },
      { name: 't', type: 'number', required: true, description: 'Время отрисовки кривой графика.' },
    ],
    pairsWith: ['odometer-stat-callout', 'benchmark-bar-race', 'gpu-waveform-monitor'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<LiveMetricSparkline label="AI Adoption" delta="+342%" t={lt} />`,
  },
  {
    id: 'screen-focus-spotlight',
    name: 'ScreenFocusSpotlight',
    title: 'Прицел-зум / фокус экрана (Tutorial)',
    group: 'graphics',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['16:9', '9:16'],
    durationSec: [1.8, 3.5],
    motionStyle: 'spotlight-pulse',
    tags: ['зум', 'фокус', 'туториал', 'скринкаст', 'подсветка', 'spotlight', 'zoom', 'tutorial'],
    description:
      'Виньетка и анимированная рамка наведения для акцента на кнопке или строке кода в скринкасте.',
    whenToUse:
      'Выделяй конкретную кнопку, настройку или параметр поверх плотного интерфейса во время обучающего видео.',
    avoidWhen:
      'Не держи виньетку дольше 3.5 сек — зритель должен снова увидеть общий контекст экрана.',
    props: [
      {
        name: 'target',
        type: 'string',
        required: true,
        description: 'Название подсвечиваемого элемента UI.',
      },
      { name: 'zoom', type: 'string', description: 'Коэффициент увеличения (например, 2.2×).' },
      { name: 't', type: 'number', required: true, description: 'Время пульсации рамки фокуса.' },
    ],
    pairsWith: ['cursor-click-shortcut', 'browser-url-reveal', 'kinetic-callout-arrow'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<ScreenFocusSpotlight target="Export 120fps" zoom="2.2×" t={lt} />`,
  },
  {
    id: 'transition-wipe-deck',
    name: 'TransitionWipeOverlay',
    title: 'Кинематографичный переход-шторка (Wipe)',
    group: 'surfaces',
    theme: 'both',
    role: 'transition',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [0.25, 0.5],
    motionStyle: 'wipe',
    tags: ['переход', 'шторка', 'склейка', 'whoosh', 'transition', 'wipe', 'overlay', '120fps'],
    description:
      'Чистый векторный переход-шторка с диагональным лучом для склейки сцен под whoosh-звук.',
    whenToUse:
      'Ставь на стыке двух контрастных сцен (например, тёмная → светлая) длительностью 250–350ms под SFX Whoosh.',
    avoidWhen: 'Не используй на каждом мелком титре — береги для реальных смен глав и тем.',
    props: [
      {
        name: 'progress',
        type: 'number',
        required: true,
        description: 'Прогресс прохода шторки (0..1).',
      },
      { name: 'accent', type: 'string', description: 'Основной HEX-цвет светового луча.' },
    ],
    pairsWith: ['sfx-whoosh-cue-strip', 'stage-backdrop-presets', 'kinetic-dark-heading'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<TransitionWipeOverlay progress={wipeP} accent="#ED8839" />`,
  },
  {
    id: 'global-tech-hub-radar',
    name: 'GlobalTechHubRadar',
    title: 'Карта ИИ-регионов (US · EU · CN · RU)',
    group: 'graphics',
    theme: 'dark',
    role: 'comparison',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.8, 5.5],
    motionStyle: 'region-cycle',
    tags: [
      'регионы',
      'география',
      'сша',
      'европа',
      'китай',
      'россия',
      'global',
      'radar',
      'ecosystems',
    ],
    description:
      'Радар-сравнение экосистем США, Европы, Китая и России с официальными логотипами платформ.',
    whenToUse:
      'Отлично подходит для обзоров мировой гонки ИИ, сравнения экосистем мессенджеров или регулирования по регионам.',
    avoidWhen:
      'Не используй, если сравниваешь только две компании из одной страны — тогда бери VsBattleSplit.',
    props: [
      {
        name: 'regions',
        type: "Array<'US' | 'EU' | 'CN' | 'RU'>",
        required: true,
        description: 'Четыре технологических региона на радаре.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время поочерёдной подсветки регионов.',
      },
    ],
    pairsWith: ['ai-release-timeline', 'floating-icon-orbit', 'leader-versus-duel'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<GlobalTechHubRadar regions={['US','EU','CN','RU']} t={lt} />`,
  },
  {
    id: 'sfx-whoosh-cue-strip',
    name: 'SfxWhooshCueStrip',
    title: 'Таймлайн саунд-дизайна (SFX Whoosh)',
    group: 'graphics',
    theme: 'dark',
    role: 'explainer',
    aspectRatios: ['16:9', '9:16'],
    durationSec: [2.2, 4.5],
    motionStyle: 'playhead-sweep',
    tags: ['звук', 'sfx', 'саунд-дизайн', 'таймлайн', 'монтаж', 'whoosh', 'audio', 'editing'],
    description:
      'Визуальная дорожка маркеров звуковых переходов (WHOOSH, POP, IMPACT, TICK) с бегущим плейхедом.',
    whenToUse:
      'Показывай в роликах про монтаж, продакшен видео, ритм анимации или визуализируй звуковые акценты сцены.',
    avoidWhen: 'Не путай с речевым спектром — для озвучки и голоса используй VoiceoverWaveform.',
    props: [
      {
        name: 'cues',
        type: 'string[]',
        required: true,
        description: 'Названия звуковых маркеров на дорожке.',
      },
      { name: 't', type: 'number', required: true, description: 'Время движения плейхеда.' },
    ],
    pairsWith: ['transition-wipe-deck', 'voiceover-waveform', 'notification-pop-stack'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<SfxWhooshCueStrip cues={['WHOOSH','POP','IMPACT','TICK']} t={lt} />`,
  },
  {
    id: 'live-social-poll',
    name: 'LiveSocialPollCard',
    title: 'Интерактивный опрос (Telegram / X Poll)',
    group: 'graphics',
    theme: 'dark',
    role: 'callout',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.5, 4.8],
    motionStyle: 'bar-fill',
    tags: ['опрос', 'голосование', 'вовлечение', 'соцсети', 'telegram', 'poll', 'engagement'],
    description:
      'Анимированные полосы голосования с плавным набором процентов для вовлечения зрителей.',
    whenToUse:
      'Ставь перед CTA или в середине ролика для вопроса к аудитории («Чем пользуетесь вы?» / «Пишите в комментариях»).',
    avoidWhen:
      'Не добавляй больше 4 вариантов ответа — сумма процентов всегда должна сходиться к 100%.',
    props: [
      { name: 'question', type: 'string', required: true, description: 'Короткий вопрос опроса.' },
      {
        name: 'options',
        type: 'Array<{ label: string; pct: number }>',
        required: true,
        description: '3–4 варианта ответа с процентами.',
      },
      {
        name: 't',
        type: 'number',
        required: true,
        description: 'Время заполнения полос голосования.',
      },
    ],
    pairsWith: ['social-post-embed', 'telegram-outro-cta', 'benchmark-bar-race'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<LiveSocialPollCard question="Главный AI-агент 2026?" options={[...]} t={lt} />`,
  },
  {
    id: 'leader-versus-duel',
    name: 'LeaderVersusDuel',
    title: 'VS-дуэль личностей IT и ИИ (Wikimedia)',
    group: 'graphics',
    theme: 'dark',
    role: 'comparison',
    aspectRatios: ['9:16', '16:9', '1:1'],
    durationSec: [2.4, 4.5],
    motionStyle: 'duel-switch',
    tags: ['дуэль', 'портрет', 'личности', 'vs', 'сравнение', 'ceo', 'leaders', 'wikimedia'],
    description:
      'Динамический сплит-экран противостояния глав техгигантов с реальными портретами из каталога.',
    whenToUse:
      'Используй для сторителлинга о конкуренции основателей и компаний (Альтман vs Амодей, Дуров vs Цукерберг, Хуанг vs Маск).',
    avoidWhen:
      'Используй только подтверждённые slug-и из базы 101 портрета, не подставляй несуществующие пути.',
    props: [
      {
        name: 'left',
        type: 'string',
        required: true,
        description: 'Slug левой личности из TECH_LEADERS.',
      },
      {
        name: 'right',
        type: 'string',
        required: true,
        description: 'Slug правой личности из TECH_LEADERS.',
      },
      {
        name: 'topic',
        type: 'string',
        required: true,
        description: 'Короткая подпись противостояния внизу.',
      },
    ],
    pairsWith: ['leader-quote-card', 'vs-battle-split', 'global-tech-hub-radar'],
    sourceFile: 'src/components/studio/extraVideoAssets.tsx',
    snippet: `<LeaderVersusDuel left="sam-altman" right="dario-amodei" topic="OpenAI vs Anthropic" />`,
  },
];

export const COMPONENT_META_BY_ID: Record<string, AgentComponentMeta> = Object.fromEntries(
  COMPONENT_REGISTRY.map((meta) => [meta.id, meta]),
);

export interface ComponentFilterCriteria {
  query?: string;
  /** Adds the English overlay to the searchable text so EN users find components. */
  locale?: 'ru' | 'en';
  group?: ComponentGroupId;
  role?: SceneRoleId;
  theme?: 'all' | 'dark' | 'light' | 'both';
  tag?: string | null;
}

export function filterComponentMetadata<T extends { id: string }>(
  items: readonly T[],
  criteria: ComponentFilterCriteria,
): T[] {
  const q = (criteria.query ?? '').trim().toLowerCase();
  const group = criteria.group ?? 'all';
  const role = criteria.role ?? 'all';
  const theme = criteria.theme ?? 'all';
  const activeTag = (criteria.tag ?? '').trim().toLowerCase();
  const english = criteria.locale === 'en';

  return items.filter((item) => {
    const meta = COMPONENT_META_BY_ID[item.id];
    if (!meta) return false;

    if (group !== 'all' && meta.group !== group) return false;
    if (role !== 'all' && meta.role !== role) return false;
    if (theme !== 'all' && meta.theme !== theme && meta.theme !== 'both') return false;
    if (activeTag && !meta.tags.some((t) => t.toLowerCase() === activeTag)) return false;

    if (!q) return true;

    const tokens = q.split(/\s+/).filter(Boolean);
    const englishFields = english
      ? [
          meta.title,
          SCENE_ROLE_LABELS[meta.role],
          meta.description,
          meta.whenToUse,
          meta.avoidWhen,
          meta.snippet,
          ...meta.tags,
          ...meta.props.map((p) => p.description),
        ].map((text) => localize('en', text))
      : [];
    const haystack = [
      meta.id,
      meta.name,
      meta.title,
      meta.group,
      meta.role,
      SCENE_ROLE_LABELS[meta.role],
      meta.theme,
      meta.motionStyle,
      meta.description,
      meta.whenToUse,
      meta.avoidWhen,
      meta.sourceFile,
      meta.snippet,
      ...meta.tags,
      ...meta.aspectRatios,
      ...meta.props.flatMap((p) => [p.name, p.type, p.description]),
      ...englishFields,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });
}

export function getTopComponentTags(limit = 12): Array<{ tag: string; count: number }> {
  const counts = new Map<string, number>();
  for (const meta of COMPONENT_REGISTRY) {
    for (const tag of meta.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ru'))
    .slice(0, limit)
    .map(([tag, count]) => ({ tag, count }));
}

export interface AgentComponentManifest {
  schema: 'motion-kit/agent-manifest-v1';
  totalComponents: number;
  roles: Record<Exclude<SceneRoleId, 'all'>, string>;
  components: AgentComponentMeta[];
}

export function buildAgentComponentManifest(): AgentComponentManifest {
  return {
    schema: 'motion-kit/agent-manifest-v1',
    totalComponents: COMPONENT_REGISTRY.length,
    roles: SCENE_ROLE_LABELS,
    components: COMPONENT_REGISTRY,
  };
}

export function buildSingleComponentAgentSpec(
  meta: AgentComponentMeta,
  roleLabel: string = SCENE_ROLE_LABELS[meta.role],
): string {
  const propsLines = meta.props
    .map((p) => `  - ${p.name}${p.required ? '' : '?'}: ${p.type} — ${p.description}`)
    .join('\n');

  const pairs = meta.pairsWith.map((id) => COMPONENT_META_BY_ID[id]?.name ?? id).join(', ');

  return [
    `Component: ${meta.name} (${meta.id})`,
    `Title: ${meta.title}`,
    `Role: ${meta.role} (${roleLabel}) | Group: ${meta.group} | Theme: ${meta.theme}`,
    `Format: ${meta.aspectRatios.join(', ')} | Duration: ${meta.durationSec[0]}–${meta.durationSec[1]}s | Motion: ${meta.motionStyle}`,
    `Tags: ${meta.tags.map((t) => `#${t}`).join(' ')}`,
    `Description: ${meta.description}`,
    `When to use: ${meta.whenToUse}`,
    `Avoid when: ${meta.avoidWhen}`,
    `Pairs with: ${pairs}`,
    `Source: ${meta.sourceFile}`,
    `Props:\n${propsLines}`,
    `JSX:\n${meta.snippet}`,
  ].join('\n');
}
