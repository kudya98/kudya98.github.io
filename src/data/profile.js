// Данные профиля. Всё текстовое содержимое собрано из резюме AI-разработчика.
// Если нужно поправить формулировки или метрики — правьте этот файл, вёрстка подхватит.

// Скриншоты AI-интеграций в рабочие процессы компании
import jiraBotStatus from '../assets/img/ai/jira-bot-status.png';
import jiraBotSla from '../assets/img/ai/jira-bot-sla.png';
import gitlabReview from '../assets/img/ai/gitlab-review.png';
import jiraGantt from '../assets/img/ai/jira-gantt.png';

export const profile = {
  name: 'Кудяков Степан Владимирович',
  shortName: 'Степан Кудяков',
  initials: 'КС',
  role: 'AI Engineer · Fullstack-разработчик',
  roleFocus: 'Prompt Engineering · LLM · RAG · React / Node.js / TypeScript',
  status: 'Открыт к предложениям',
  location: 'Новосибирск',
  relocation: 'Готов к переезду: Москва, Санкт-Петербург',
  workFormat: 'Удалённо · гибрид · офис',
  experienceSummary: '7 лет 3 месяца коммерческого опыта',
  about: [
    'AI Engineer / Fullstack-разработчик с 7-летним коммерческим опытом в финтехе и e-commerce. Последний год перешёл на prompt engineering как основное направление: проектирование и оптимизация промптов, RAG-пайплайны, AI-агенты, function calling, evaluation и observability.',
    'Сильные стороны: prompt design и prompt optimization под измеримые метрики, проектирование AI-ассистентов и агентов для внутренних процессов, интеграция LLM в GitLab CI и релизный цикл, автоматизация инженерных workflow, оптимизация производительности, unit-тестирование и code-review.',
  ],
  contacts: {
    email: 'kuds4869@gmail.com',
    phone: '+7 923 230-03-59',
    phoneHref: 'tel:+79232300359',
    github: 'https://github.com/kudya98/',
    githubHandle: 'kudya98',
    site: 'https://kudya98.github.io/',
  },
  languages: [
    { name: 'Русский', level: 'родной', value: 100 },
    { name: 'Английский', level: 'B2 — средне-продвинутый', value: 65 },
  ],
  education: {
    year: '2020',
    university: 'Новосибирский государственный технический университет, Новосибирск',
    faculty: 'Автоматики и вычислительной техники',
    major: 'Информатика и вычислительная техника',
    degree: 'Высшее образование',
  },
};

// Ключевые метрики — используются в шапке и блоке достижений
export const metrics = [
  { value: '7+', label: 'лет коммерческого опыта', hint: '7 лет 3 месяца' },
  { value: '~35%', label: 'быстрее поиск по задачам', hint: 'LLM-ассистент + RAG' },
  { value: '~25%', label: 'быстрее code-review', hint: 'AI code-review бот в CI' },
  { value: '~40%', label: 'меньше ручных релизов', hint: 'AI-агенты и оркестрация' },
  { value: '~85%', label: 'покрытие unit-тестами', hint: '3 микрофронтенда + 2 BFF' },
];

// Опыт работы: description — массив абзацев, highlights — пункты-достижения
export const experience = [
  {
    id: 'rgs',
    company: 'Росгосстрах',
    url: 'http://www.rgs.ru/',
    industry: 'Страхование, перестрахование',
    location: 'Москва',
    period: 'Апр 2023 — сейчас',
    duration: '3 года 9 мес.',
    current: true,
    title: 'Senior Fullstack / AI Engineer',
    stackShort: ['React', 'TypeScript', 'Node.js', 'LLM', 'OpenAI API', 'RAG'],
    description: [
      'Личный кабинет продавца страховой компании — многостраничное приложение для оформления полисов. Микросервисная архитектура: микрофронтенды (модули) + BFF, каждый в отдельном репозитории. Последний год — переход на prompt engineering и внедрение LLM-решений: AI-ассистенты, RAG, AI-агенты, автоматизация инженерных процессов.',
    ],
    highlights: [
      {
        title: 'LLM-ассистент для внутреннего мессенджера',
        text: 'Спроектировал и внедрил на Node.js + TypeScript + OpenAI API: трекинг Jira-задач, статусы, поиск по базе знаний. Реализовал RAG-пайплайн (эмбеддинги, векторный поиск, chunking, reranking), function calling / tool use, guardrails и fallback-стратегии.',
        effect: '−35% время поиска информации',
      },
      {
        title: 'AI code-review бот в GitLab CI',
        text: 'Автоматическое ревью MR, детекция багов, стилевых и security-проблем, генерация summary изменений. Настроил evaluation качества ответов (golden set, precision/recall, регрессионные прогоны) и LLM observability (логирование промптов, трейсинг, стоимость токенов).',
        effect: '−25% время code-review',
      },
      {
        title: 'Автоматизация релизного цикла на AI-агентах',
        text: 'Релизная политика, git-ветки и деплой на стенды через AI-агентов и LLM-оркестрацию: генерация release notes, авто-мердж, проверка compliance-правил, суммаризация изменений.',
        effect: '−40% ручных операций',
      },
      {
        title: 'AI-агенты для внутренних процессов',
        text: 'Jira, Confluence, Git: tool calling, многошаговые сценарии, интеграция через OpenAPI-интерфейсы, кэширование и rate-limiting. Настроил LLM-observability: трейсинг запросов, дашборды по latency/cost/quality, алерты на деградацию.',
        effect: null,
      },
      {
        title: 'Prompt engineering как специализация',
        text: 'Проектирование, оптимизация и версионирование промптов: prompt design (system/user/few-shot, chain-of-thought, structured output), prompt optimization (A/B-тесты промптов, итерации по метрикам качества), prompt versioning и prompt registry.',
        effect: null,
      },
      {
        title: 'Fullstack-контур: 3 микрофронтенда и 2 BFF',
        text: 'С нуля разработал 3 микрофронтенда и 2 BFF-сервиса (React, TypeScript, Node.js). Сложные многостраничные формы на React Hook Form + Zod, библиотека сквозного логирования на Winston (MF → BFF → backend), PostgreSQL + TypeORM, Lerna, unit-тесты ~85%.',
        effect: '−40% время отклика',
      },
    ],
    stack: [
      'React', 'TypeScript', 'Node.js', 'OpenAI API', 'LLM', 'Prompt engineering', 'RAG', 'Embeddings',
      'Vector search', 'Function calling', 'AI agents', 'Guardrails', 'Evaluation', 'LLM observability',
      'React Hook Form', 'Zod', 'PostgreSQL', 'TypeORM', 'Lerna', 'Winston', 'Webpack', 'ESLint',
      'Jest', 'GitLab CI', 'Docker',
    ],
  },
  {
    id: 'sbertech',
    company: 'SberTech',
    url: 'https://sbertech.ru/',
    industry: 'Информационные технологии, системная интеграция',
    location: null,
    period: 'Фев 2020 — Мар 2023',
    duration: '3 года 2 мес.',
    current: false,
    title: 'Middle Frontend developer',
    stackShort: ['React', 'Redux', 'TypeScript', 'Java', 'Spring', 'Oracle'],
    description: [
      'B2B-проект для ПАО Сбербанк — веб-приложение оценки кредитного риска. Заказчик вносит данные о заёмщике и получает метрики (например, риск банкротства).',
    ],
    highlights: [
      { title: 'Интерфейс и данные', text: 'Разработал пользовательский интерфейс веб-приложения на React, Redux и TypeScript. Реализовал работу с сущностями в базе данных Oracle: писал SQL-скрипты для выборок и отчётов.', effect: null },
      { title: 'Frontend ↔ backend', text: 'Участвовал в разработке серверного кода на Java (Spring), обеспечивая связку frontend ↔ backend. Покрыл тестами frontend и backend части приложения (Jest, Enzyme).', effect: null },
      { title: 'CI/CD и процесс', text: 'Настроил CI/CD: писал скрипты для Jenkins, разворачивал приложение в dev, test и prod средах, работал с релизными ветками Git. Участвовал в code-review и коммуникации с коллегами из ПАО Сбербанк. Работа велась по Scrum.', effect: null },
    ],
    stack: ['React', 'Redux', 'Redux-thunk', 'TypeScript', 'Jest', 'Enzyme', 'CSS', 'Java', 'Spring', 'Oracle', 'Jenkins', 'OpenShift', 'Git'],
  },
  {
    id: 'yandex',
    company: 'Яндекс',
    url: 'https://yandex.ru/jobs/',
    industry: 'Интернет-компания · Яндекс.Маркет',
    location: 'Москва',
    period: 'Июн 2019 — Сен 2019',
    duration: '4 мес.',
    current: false,
    title: 'Junior Frontend developer',
    stackShort: ['React', 'Redux', 'RxJS', 'Flow', 'Selenium'],
    description: [
      'Летняя стажировка в Яндекс.Маркете. Команда развивала функционал пользовательского контента (отзывы и др.) на мобильной и десктопной версиях сайта — два отдельных репозитория.',
    ],
    highlights: [
      { title: 'Разработка и релиз', text: 'Верстал страницы и интегрировал новый функционал в production. Исправлял баги в мобильной и десктопной версиях сайта.', effect: null },
      { title: 'Тестирование', text: 'Покрыл код авто- и юнит-тестами (Jest, Enzyme, Selenium WebDriver).', effect: null },
      { title: 'Командная работа', text: 'Участвовал в code-review и коммуникации с аналитиками, дизайнерами и backend-командой.', effect: null },
    ],
    stack: ['React', 'Redux', 'RxJS', 'Flow', 'CSS', 'Git', 'Selenium WebDriver', 'Jest', 'Enzyme'],
  },
];

// Группы навыков для блока «Стек»
export const skillGroups = [
  {
    id: 'ai',
    title: 'AI / Prompt Engineering',
    icon: 'sparkles',
    accent: true,
    items: [
      'OpenAI API', 'LLM', 'Prompt design', 'Prompt optimization', 'Prompt versioning',
      'Few-shot', 'Chain-of-thought', 'Structured output', 'RAG', 'Embeddings',
      'Vector search', 'Function calling / tool use', 'AI agents', 'Guardrails',
      'Evaluation', 'LLM observability', 'Token cost optimization',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'React Hooks', 'Redux', 'Redux-thunk', 'Redux-Saga', 'TypeScript', 'JavaScript (ES6+)', 'SSR', 'WebSockets', 'HTML5', 'CSS3', 'Sass/SCSS', 'Styled Components', 'React Hook Form', 'Zod'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express', 'Java (Spring)', 'REST API', 'Winston', 'Zod'],
  },
  {
    id: 'data',
    title: 'Базы данных',
    icon: 'database',
    items: ['PostgreSQL', 'TypeORM', 'MongoDB', 'Oracle', 'SQL', 'pgvector / Qdrant-подобные векторные хранилища'],
  },
  {
    id: 'tools',
    title: 'Инструменты',
    icon: 'wrench',
    items: ['Webpack', 'Vite', 'Docker', 'Git', 'GitLab CI', 'Jenkins', 'OpenShift', 'Lerna', 'ESLint'],
  },
  {
    id: 'testing',
    title: 'Тестирование',
    icon: 'check',
    items: ['Jest', 'Enzyme', 'React Testing Library', 'Selenium WebDriver'],
  },
  {
    id: 'methodology',
    title: 'Методологии',
    icon: 'git',
    items: ['Agile', 'Scrum', 'Code-review', 'CI/CD', 'MLOps-подходы к LLM: eval, observability, guardrails, prompt versioning'],
  },
];

// Старые рукописные проекты до ИИ — отдельный блок «Легаси-портфолио»
export const legacyProjects = [
  {
    id: 'shooter',
    title: 'Изометрическая Single-Player игра',
    tag: 'Игра · Three.js',
    year: '2019',
    description:
      'Изометрический шутер, написанный на Three.js и TypeScript: 3D-сцена, движение персонажа, оружие, враги-зомби с анимациями (FBX), звук и интерфейс.',
    bullets: ['Three.js, TypeScript, React, Redux', 'Анимации персонажей и модели FBX', '3D-сцена, кастомные шейдеры, HUD и звук'],
    stack: ['Three.js', 'TypeScript', 'React', 'Redux', 'Webpack'],
    demo: 'https://kudya98.github.io/shooter/',
    repo: 'https://github.com/kudya98/threejs-singleplayer-game',
    preview: 'shooter.gif',
  },
  {
    id: 'astbuilder',
    title: 'AST Builder — дипломная работа',
    tag: 'Диплом · Компиляторы',
    year: '2019',
    description:
      'Веб-приложение, которое строит синтаксические деревья по исходному коду и сериализует их в JSON и XML, а также выполняет обратное преобразование — генерирует исходный код по дереву и парсит его.',
    bullets: ['Парсеры для JavaScript, C, PHP и др. (ANTLR, acorn, php-parser)', 'Редактор Monaco, визуализация деревьев, импорт/экспорт', 'React, Redux, Electron-сборка'],
    stack: ['React', 'Redux', 'ANTLR', 'Monaco Editor', 'Electron', 'Webpack'],
    demo: 'https://kudya98.github.io/astbuilder/',
    repo: 'https://github.com/kudya98/astbuilder',
    preview: 'astbuilder.gif',
  },
  {
    id: 'iterator',
    title: 'Паттерн «Итератор» на TypeScript',
    tag: 'Алгоритмы · TypeScript',
    year: '2019',
    description:
      'Простая реализация паттерна «Итератор» для структуры данных «бинарное дерево» на TypeScript с наглядной визуализацией обхода дерева.',
    bullets: ['Паттерн «Итератор» на TypeScript', 'Структура данных «бинарное дерево»', 'Визуализация обхода дерева на странице-демо'],
    stack: ['TypeScript', 'Treant.js', 'Raphael', 'CSS'],
    demo: 'https://kudya98.github.io/iterator/',
    repo: 'https://github.com/kudya98/iterator',
    preview: 'iterator.gif',
  },
  {
    id: 'chat',
    title: 'Real-time чат на Socket.io',
    tag: 'Node.js · WebSockets',
    year: '2019',
    description:
      'Чат с авторизацией и регистрацией: сообщения доставляются в реальном времени через Socket.io, пользователи и история хранятся в MySQL.',
    bullets: ['Socket.io + Express', 'Аутентификация, сессии, MySQL', 'React-клиент'],
    stack: ['Node.js', 'Express', 'Socket.io', 'MySQL', 'React'],
    demo: null,
    repo: 'https://github.com/kudya98/chat',
    preview: 'chat.png',
  },
  {
    id: 'pagination',
    title: 'Серверная пагинация с MongoDB',
    tag: 'Fullstack · MongoDB',
    year: '2019',
    description:
      'Демонстрация пагинации на стороне сервера: React + React Router на клиенте, Express + MongoDB (Mongoose) на бэкенде, генерация тестовых данных через Faker.',
    bullets: ['React + React Router', 'Express + MongoDB', 'Постраничная выборка из базы'],
    stack: ['React', 'Express', 'MongoDB', 'Mongoose'],
    demo: null,
    repo: 'https://github.com/kudya98/pagination',
    preview: 'pagination.png',
  },
  {
    id: 'sort-algorithms',
    title: 'Сравнение алгоритмов сортировки',
    tag: 'Визуализация · Алгоритмы',
    year: '2019',
    description:
      'Интерактивное сравнение различных алгоритмов сортировки: сервер отдаёт замеры, клиент строит графики производительности на CanvasJS.',
    bullets: ['Несколько алгоритмов сортировки', 'Графики производительности', 'Express + CanvasJS'],
    stack: ['JavaScript', 'Express', 'CanvasJS', 'React'],
    demo: null,
    repo: 'https://github.com/kudya98/sort-algorithms',
    preview: 'sort-algorithms.png',
  },
  {
    id: 'ajax-db-search',
    title: 'AJAX-поиск по базе MongoDB',
    tag: 'Fullstack · AJAX',
    year: '2019',
    description:
      'Учебный проект: клиент на React ищет пользователей по базе MongoDB через AJAX-запросы к Express-серверу, с постраничной навигацией.',
    bullets: ['React-клиент', 'Express + MongoDB', 'AJAX-запросы и фильтрация'],
    stack: ['React', 'Express', 'MongoDB', 'AJAX'],
    demo: null,
    repo: 'https://github.com/kudya98/ajax-db-search',
    preview: null,
  },
  {
    id: 'rtmp-hls-server',
    title: 'RTMP / HLS стриминг-сервер',
    tag: 'Node.js · Стриминг',
    year: '2019',
    description:
      'Сервер для приёма RTMP-потока и раздачи его по HLS: Node.js + node-media-server, UDP-модуль, React-клиент для просмотра.',
    bullets: ['RTMP → HLS через node-media-server', 'UDP-модуль', 'React + Redux клиент'],
    stack: ['Node.js', 'Express', 'node-media-server', 'React', 'Webpack'],
    demo: null,
    repo: 'https://github.com/kudya98/rtmp-hls-server',
    preview: null,
  },
  {
    id: 'sudoku-solver',
    title: 'Sudoku Solver',
    tag: 'Алгоритмы · JavaScript',
    year: '2019',
    description:
      'Решатель судоку на чистом JavaScript: перебор с возвратом, компактный алгоритм в одном файле — классическая задачка для отработки рекурсии.',
    bullets: ['Алгоритм перебора с возвратом', 'Чистый JavaScript без зависимостей'],
    stack: ['JavaScript'],
    demo: null,
    repo: 'https://github.com/kudya98/sudoku-solver',
    preview: null,
  },
  {
    id: 'js-card-generator',
    title: 'Генератор визитных карточек',
    tag: 'Frontend · jQuery',
    year: '2019',
    description:
      'Одностраничное приложение на чистом JavaScript и jQuery, которое собирает визитную карточку по введённым данным и позволяет скачать результат.',
    bullets: ['Vanilla JS + jQuery', 'Кастомные шрифты и CSS', 'Экспорт готовой карточки'],
    stack: ['JavaScript', 'jQuery', 'HTML', 'CSS'],
    demo: null,
    repo: 'https://github.com/kudya98/js-card-generator',
    preview: null,
  },
  {
    id: 'php-notes',
    title: 'Заметки на PHP + React',
    tag: 'PHP · CRUD',
    year: '2019',
    description:
      'CRUD-приложение для заметок: PHP-бэкенд с JSON-API, регистрация и авторизация, React-фронтенд, подключённый через CDN-сборку.',
    bullets: ['PHP + JSON API', 'Регистрация и логин', 'React-фронтенд'],
    stack: ['PHP', 'JavaScript', 'React', 'JSON'],
    demo: null,
    repo: 'https://github.com/kudya98/php-notes',
    preview: null,
  },
  {
    id: 'test1',
    title: 'Todo-приложение (учебный проект)',
    tag: 'React · Redux',
    year: '2019',
    description:
      'Классический учебный To-Do на React + Redux со сборкой Webpack и SCSS-стилями: добавление, удаление и отметка выполненных задач, хранение в localStorage.',
    bullets: ['React + Redux', 'Webpack + Babel', 'SCSS, localStorage'],
    stack: ['React', 'Redux', 'Webpack', 'SCSS'],
    demo: null,
    repo: 'https://github.com/kudya98/test1',
    preview: null,
  },
];

// Импорт превью для карточек легаси-проектов
import shooterPreview from '../assets/img/projects/shooter.gif';
import astbuilderPreview from '../assets/img/projects/astbuilder.gif';
import iteratorPreview from '../assets/img/projects/iterator.gif';
import chatPreview from '../assets/img/projects/chat.png';
import paginationPreview from '../assets/img/projects/pagination.png';
import sortPreview from '../assets/img/projects/sort-algorithms.png';

const previews = {
  'shooter.gif': shooterPreview,
  'astbuilder.gif': astbuilderPreview,
  'iterator.gif': iteratorPreview,
  'chat.png': chatPreview,
  'pagination.png': paginationPreview,
  'sort-algorithms.png': sortPreview,
};

export function getProjectPreview(project) {
  return project.preview ? previews[project.preview] || null : null;
}

// Примеры интеграции ИИ в рабочие процессы компании — блок «AI-интеграции».
// icon: 'bot' | 'review' | 'gantt' — подбирает иконку в App.jsx.
export const aiIntegrations = [
  {
    id: 'jira-notifier-bot',
    icon: 'bot',
    tag: 'Telegram-бот · Jira',
    title: 'Jira-Notifier-Bot: статус задач и SLA прямо в чате',
    description:
      'Бот присылает в командный чат карточку задачи и статистику по SLA — без похода в Jira. В карточке ключ и проект, метка, спринт, исполнитель, число комментариев и отметки о прохождении этапов — от бизнес-анализа и разработки до stage и прода. Рядом — статистика: Lead Time, ожидание старта, аналитика, разработка, тестирование и блокировки.',
    points: [
      'Уведомления о статусе задачи, назначении и комментариях',
      'Этапы работ с отметками времени: dev → ift → stage → prod',
      'SLA-метрики: Lead Time, очереди и блокировки',
      'Ссылки на задачу и Jira-Гант, команды бота в чате',
    ],
    stack: ['Jira API', 'Telegram Bot API', 'LLM', 'SLA-метрики', 'Webhooks'],
    screenshots: [
      {
        src: jiraBotStatus,
        alt: 'Карточка дефекта AGENTS-25531 в Telegram: ключ, проект, спринт, исполнитель, метки и прогресс по этапам',
        caption: 'Карточка задачи: ключ, проект, спринт, исполнитель и пройденные этапы',
      },
      {
        src: jiraBotSla,
        alt: 'Статистика SLA по задаче в Telegram: Lead Time, ожидание старта, аналитика, разработка и тестирование',
        caption: 'Статистика SLA: Lead Time, ожидание, аналитика, разработка и тестирование',
      },
    ],
  },
  {
    id: 'gitlab-auto-review',
    icon: 'review',
    tag: 'GitLab CI · AI code-review',
    title: 'Авторевью merge request’ов с проверкой по требованиям',
    description:
      'AI-бот в GitLab CI оставляет ревью на merge request: сверяет изменения с постановкой задачи и отмечает, что учтено, что требует проверки, а что не реализовано. Дальше — что фактически сделано, на что обратить внимание, пошаговые рекомендации тестировщику и оценка безопасности.',
    points: [
      'Чек-лист требований: учтено / требует проверки / не реализовано',
      'Сверка MR с постановкой задачи и фактическими изменениями',
      'Рекомендации тестировщику с ожидаемым результатом',
      'Оценка безопасности и вердикт «можно вливать»',
      'Экономия времени код-ревью — около 25%',
    ],
    stack: ['GitLab CI', 'LLM', 'Code review', 'Compliance'],
    screenshots: [
      {
        src: gitlabReview,
        alt: 'Авторевью merge request в GitLab: чек-лист требований, реализованные изменения, рекомендации тестировщику и оценка безопасности 100%',
        caption: 'Комментарий бота в MR: разбор по пунктам, рекомендации тестировщику и оценка безопасности',
      },
    ],
  },
  {
    id: 'jira-gantt',
    icon: 'gantt',
    tag: 'Jira · Аналитика процесса',
    title: 'Jira-Гант и иерархия времени: видно, куда уходит время задачи',
    description:
      'Дашборд по задачам Jira: сверху диаграмма Ганта с этапами, исполнителями и длительностью каждого шага, снизу — «иерархия времени», которая показывает, как время задачи распределяется между участниками и работами: разработка, ревью, тестирование, ожидание релиза.',
    points: [
      'Таймлайн задачи: кто, что и сколько делал',
      'Ожидания и очереди видны отдельными отрезками',
      '«Иерархия времени»: вклад каждого участника и этапа',
      'Помогает находить узкие места и ускорять поток задач',
    ],
    stack: ['Jira API', 'Диаграмма Ганта', 'Визуализация', 'Аналитика процесса'],
    screenshots: [
      {
        src: jiraGantt,
        alt: 'Дашборд Jira-Гант: таймлайн задачи AGENTS-25531 по этапам и исполнителям и диаграмма иерархии времени',
        caption: 'Jira-Гант: этапы задачи, исполнители и иерархия времени',
      },
    ],
  },
];

// Данные «О себе» для вкладки резюме — необязательная дополнительная информация
export const extraInfo = [
  { label: 'Гражданство', value: 'Россия' },
  { label: 'Разрешение на работу', value: 'Россия' },
  { label: 'Командировки', value: 'Готов к командировкам' },
  { label: 'Тип занятости', value: 'Полная занятость' },
  { label: 'Специализация', value: 'Программист, разработчик' },
];
