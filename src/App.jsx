import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Braces,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  Github,
  GraduationCap,
  Languages,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  aiIntegrations,
  experience,
  extraInfo,
  getProjectPreview,
  legacyProjects,
  metrics,
  profile,
  skillGroups,
} from './data/profile.js';

// Иконки для групп навыков
const skillIcons = {
  sparkles: Sparkles,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  wrench: Wrench,
  check: CheckCircle2,
  git: GitBranch,
};

// Направления работы в блоке «О себе»
const focusAreas = [
  {
    icon: Bot,
    title: 'LLM-ассистенты',
    text: 'Проектирование ассистентов и AI-агентов: RAG-пайплайны, function calling, guardrails и fallback-стратегии.',
  },
  {
    icon: Target,
    title: 'Prompt Engineering',
    text: 'Prompt design, оптимизация по метрикам, A/B-тесты, версионирование и prompt registry.',
  },
  {
    icon: Workflow,
    title: 'AI в инженерных процессах',
    text: 'AI code-review в GitLab CI, автоматизация релизов и деплоя, суммаризация изменений.',
  },
  {
    icon: ShieldCheck,
    title: 'Evaluation и observability',
    text: 'Golden set, precision/recall, регрессионные прогоны, трейсинг, latency/cost/quality-дашборды.',
  },
];

// Категории легаси-проектов для фильтра
const projectCategories = {
  shooter: ['game'],
  astbuilder: ['web'],
  iterator: ['web', 'algorithms'],
  chat: ['web', 'node'],
  pagination: ['web', 'node'],
  'sort-algorithms': ['web', 'node', 'algorithms'],
  'ajax-db-search': ['web', 'node'],
  'rtmp-hls-server': ['node'],
  'sudoku-solver': ['algorithms'],
  'js-card-generator': ['web'],
  'php-notes': ['web'],
  test1: ['web'],
};

const filters = [
  { id: 'all', label: 'Все проекты' },
  { id: 'game', label: 'Игры и 3D' },
  { id: 'web', label: 'Веб-приложения' },
  { id: 'node', label: 'Node.js / Fullstack' },
  { id: 'algorithms', label: 'Алгоритмы' },
];

// Плавная прокрутка к якорю (с учётом высоты шапки)
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Header() {
  const links = [
    ['about', 'О себе'],
    ['experience', 'Опыт'],
    ['skills', 'Стек'],
    ['ai-integrations', 'AI-интеграции'],
    ['legacy', 'Легаси-проекты'],
    ['education', 'Образование'],
    ['contact', 'Контакты'],
  ];
  return (
    <header className="site-header">
      <div className="container">
        <a className="brand" href="#top" aria-label="Наверх">
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-text">
            {profile.shortName}
            <small>{profile.role}</small>
          </span>
        </a>
        <nav className="nav" aria-label="Основная навигация">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="icon-link"
            href={profile.contacts.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Профиль GitHub"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a className="btn btn-primary btn-sm" href="/resume.html" download="Кудяков_Степан_резюме.html">
            <Download size={15} />
            <span className="btn-label">Резюме</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const stats = [
    { value: '7+', label: 'лет коммерческого опыта' },
    metrics[1],
    metrics[2],
    metrics[3],
  ];
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">
              <span className="status-dot" />
              {profile.status} · {profile.location}
            </span>
            <h1>
              Кудяков <span className="gradient-text">Степан</span>
            </h1>
            <p className="hero-role">
              AI Engineer · <span>Fullstack-разработчик</span>
            </p>
            <p className="hero-lead">
              Prompt Engineering, LLM-ассистенты, RAG, AI-агенты, evaluation и observability.
              React / Node.js / TypeScript. 7 лет коммерческого опыта в финтехе и e-commerce.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/resume.html" download="Кудяков_Степан_резюме.html">
                <FileText size={17} />
                Скачать резюме
              </a>
              <a className="btn btn-ghost" href={`mailto:${profile.contacts.email}`}>
                <Mail size={17} />
                Написать
              </a>
              <a className="btn btn-ghost" href={profile.contacts.github} target="_blank" rel="noreferrer">
                <Github size={17} />
                GitHub
              </a>
            </div>
            <div className="hero-meta">
              <span className="pill">
                <MapPin size={14} />
                {profile.location}
              </span>
              <span className="pill">
                <Briefcase size={14} />
                {profile.workFormat}
              </span>
              <span className="pill">
                <ArrowUpRight size={14} />
                {profile.relocation}
              </span>
            </div>
            <div className="hero-stats">
              {stats.map((m) => (
                <div className="stat" key={m.label}>
                  <div className="stat-value">{m.value}</div>
                  <div className="stat-label">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-photo">
            <div className="photo-frame">
              <img src="/avatar.jpg" alt="Кудяков Степан Владимирович" width="390" height="390" />
              <div className="photo-badge">
                <span className="status-dot" />
                <span>
                  {profile.shortName}
                  <small>{profile.experienceSummary}</small>
                </span>
              </div>
              <span className="photo-chip">&lt;AI / Fullstack /&gt;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">О себе</span>
            <h2 className="section-title">AI-инженер с сильным fullstack-фундаментом</h2>
          </div>
        </div>
        <div className="about-grid">
          <div className="about-text">
            {profile.about.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <p>
              {profile.experienceSummary} в финтехе и e-commerce: Росгосстрах, SberTech, Яндекс.
              Последний год — основное направление AI / Prompt Engineering.
            </p>
          </div>
          <div className="focus-grid">
            {focusAreas.map(({ icon: Icon, title, text }) => (
              <div className="focus-card" key={title}>
                <div className="focus-icon">
                  <Icon size={18} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [activeId, setActiveId] = useState(experience[0].id);
  const active = experience.find((e) => e.id === activeId) || experience[0];

  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Опыт работы</span>
            <h2 className="section-title">
              {profile.experienceSummary.replace(' коммерческого опыта', '')} опыта
            </h2>
            <p className="section-lead">
              От frontend-стажировки в Яндексе до Senior Fullstack / AI Engineer в Росгосстрахе:
              путь от интерфейсов к LLM-ассистентам, агентам и автоматизации инженерных процессов.
            </p>
          </div>
        </div>
        <div className="exp-layout">
          <div className="exp-tabs" role="tablist" aria-label="Места работы">
            {experience.map((job) => (
              <button
                key={job.id}
                type="button"
                role="tab"
                aria-selected={activeId === job.id}
                className={`exp-tab ${activeId === job.id ? 'active' : ''}`}
                onClick={() => setActiveId(job.id)}
              >
                <div className="exp-tab-top">
                  <h3>{job.company}</h3>
                  {job.current && (
                    <span className="live-dot">
                      <span className="status-dot" />
                      сейчас
                    </span>
                  )}
                </div>
                <div className="exp-tab-role">{job.title}</div>
                <div className="exp-tab-period">
                  {job.period} · {job.duration}
                </div>
              </button>
            ))}
          </div>

          <article className="exp-panel" role="tabpanel">
            <div className="exp-head">
              <div>
                <h3 className="exp-company">
                  {active.company}
                  {active.url && (
                    <a href={active.url} target="_blank" rel="noreferrer">
                      {active.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </h3>
                <p className="exp-title">{active.title}</p>
                <p className="exp-sub">
                  {active.location ? `${active.location} · ` : ''}
                  {active.industry}
                </p>
              </div>
              <div className="exp-period">
                <strong>{active.period}</strong>
                {active.duration}
              </div>
            </div>

            <div className="exp-desc">
              {active.description.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            <ul className="exp-highlights">
              {active.highlights.map((h) => (
                <li className="exp-highlight" key={h.title}>
                  <Sparkles size={17} />
                  <div>
                    <h4>
                      {h.title}
                      {h.effect && <span className="effect">{h.effect}</span>}
                    </h4>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="exp-stack-label">Стек</p>
            <div className="chip-row">
              {active.stack.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Технологии</span>
            <h2 className="section-title">Стек и инструменты</h2>
            <p className="section-lead">
              AI / Prompt Engineering — основное направление. Fullstack на React, Node.js и
              TypeScript — база, на которой строятся LLM-решения.
            </p>
          </div>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.icon] || Code2;
            return (
              <div className={`skill-card ${group.accent ? 'accent' : ''}`} key={group.id}>
                <div className="skill-head">
                  <span className="skill-icon">
                    <Icon size={18} />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span className={`chip ${group.accent ? 'chip-accent' : ''}`} key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Короткая подпись для карточек без превью (первый тег из категории проекта)
function placeholderLabel(project) {
  if (project.id === 'rtmp-hls-server') return 'RTMP / HLS';
  if (project.id === 'ajax-db-search') return 'MongoDB';
  if (project.id === 'php-notes') return 'PHP API';
  if (project.id === 'js-card-generator') return 'jQuery';
  if (project.id === 'sudoku-solver') return 'Sudoku';
  return project.stack[0];
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  if (!project) return null;
  const preview = getProjectPreview(project);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
          <X size={18} />
        </button>
        {preview && (
          <div className="modal-media">
            <img src={preview} alt={`Превью проекта «${project.title}»`} />
          </div>
        )}
        <div className="modal-body">
          <span className="eyebrow">
            {project.tag} · {project.year}
          </span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul>
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="chip-row" style={{ marginBottom: 18 }}>
            {project.stack.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
          <div className="project-links">
            {project.demo && (
              <a className="project-link primary" href={project.demo} target="_blank" rel="noreferrer">
                <ExternalLink size={14} />
                Открыть демо
              </a>
            )}
            <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
              <Github size={14} />
              Исходный код
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Иконки для карточек AI-интеграций
const aiIntegrationIcons = {
  bot: MessageSquare,
  review: GitPullRequest,
  gantt: Workflow,
};

// Просмотр скриншота AI-интеграции в полном размере
function ScreenshotModal({ shot, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={shot.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal shot-modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
          <X size={18} />
        </button>
        <div className="shot-modal-media">
          <img src={shot.src} alt={shot.alt} />
        </div>
        {shot.caption && <p className="shot-modal-caption">{shot.caption}</p>}
      </div>
    </div>
  );
}

function AiIntegrations() {
  const [activeShot, setActiveShot] = useState(null);

  return (
    <section className="section" id="ai-integrations">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">AI в рабочих процессах</span>
            <h2 className="section-title">Интеграция ИИ в процессы компании</h2>
            <p className="section-lead">
              Примеры того, как LLM и боты встроены в ежедневную работу команды: уведомления по
              задачам Jira, авторевью merge request’ов и аналитика времени. Нажмите на скриншот,
              чтобы открыть его в полном размере.
            </p>
          </div>
        </div>

        <div className="ai-grid">
          {aiIntegrations.map((item) => {
            const Icon = aiIntegrationIcons[item.icon] || Sparkles;
            const shots = item.screenshots || [];
            const multiple = shots.length > 1;
            return (
              <article className="ai-card" key={item.id}>
                <div className="ai-card-info">
                  <div className="ai-card-head">
                    <span className="ai-card-icon">
                      <Icon size={20} />
                    </span>
                    <span className="ai-card-tag">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className="ai-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="chip-row ai-stack">
                    {item.stack.map((tech) => (
                      <span className="chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`ai-shots ${multiple ? 'ai-shots-double' : 'ai-shots-single'}`}>
                  {shots.map((shot) => (
                    <figure className="ai-shot" key={shot.src}>
                      <button
                        type="button"
                        className="ai-shot-btn"
                        onClick={() => setActiveShot(shot)}
                        aria-label={`Открыть скриншот в полном размере: ${shot.caption || shot.alt}`}
                      >
                        <img src={shot.src} alt={shot.alt} loading="lazy" />
                        <span className="ai-shot-zoom" aria-hidden="true">
                          <ZoomIn size={16} />
                        </span>
                      </button>
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeShot && <ScreenshotModal shot={activeShot} onClose={() => setActiveShot(null)} />}
    </section>
  );
}

function LegacyProjects() {
  const [filter, setFilter] = useState('all');
  const [modalProject, setModalProject] = useState(null);

  const visible = useMemo(() => {
    if (filter === 'all') return legacyProjects;
    return legacyProjects.filter((p) => (projectCategories[p.id] || []).includes(filter));
  }, [filter]);

  return (
    <section className="section" id="legacy">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Легаси-портфолио</span>
            <h2 className="section-title">Проекты, написанные руками — до эры ИИ</h2>
            <p className="section-lead">
              2019: игры на Three.js, дипломный AST-редактор, чаты, стриминг и алгоритмы.
              Всё это — до того, как LLM стали частью рабочего процесса.
            </p>
          </div>
        </div>

        <div className="legacy-banner">
          <FolderGit2 size={20} />
          <p>
            <strong>Отдельный блок «до ИИ».</strong> Эти проекты написаны вручную в 2019 году —
            без кодогенерации и LLM-ассистентов. Они показывают фундамент: алгоритмы, сети, 3D,
            fullstack и умение доводить пет-проекты до рабочей демо-страницы.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Фильтр проектов">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visible.map((project) => {
            const preview = getProjectPreview(project);
            const hasDemo = Boolean(project.demo);
            return (
              <article className="project-card" key={project.id}>
                <div className="project-media">
                  {preview ? (
                    <button
                      type="button"
                      className="project-media-btn"
                      onClick={() => setModalProject(project)}
                      aria-label={`Открыть превью проекта «${project.title}»`}
                    >
                      <img src={preview} alt={`Превью проекта «${project.title}»`} loading="lazy" />
                    </button>
                  ) : (
                    <div className="project-placeholder" aria-hidden="true">
                      <span>
                        <Braces size={28} />
                        {placeholderLabel(project)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-tag">{project.tag}</span>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="project-bullets">
                    {project.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="chip-row project-stack">
                    {project.stack.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {hasDemo && (
                      <a className="project-link primary" href={project.demo} target="_blank" rel="noreferrer">
                        <ExternalLink size={14} />
                        Демо
                      </a>
                    )}
                    <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                      <Github size={14} />
                      Код
                    </a>
                    {preview && (
                      <button type="button" className="project-link" onClick={() => setModalProject(project)}>
                        <Eye size={14} />
                        Превью
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="legacy-more">
          Полный список репозиториев —{' '}
          <a href={profile.contacts.github} target="_blank" rel="noreferrer">
            github.com/kudya98
          </a>{' '}
          · Показано {visible.length} из {legacyProjects.length} проектов
        </p>
      </div>

      {modalProject && <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />}
    </section>
  );
}

function Education() {
  const edu = profile.education;
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Образование и языки</span>
            <h2 className="section-title">База и кругозор</h2>
          </div>
        </div>
        <div className="edu-grid">
          <div className="edu-card">
            <span className="edu-icon">
              <GraduationCap size={24} />
            </span>
            <div>
              <span className="edu-year">{edu.year}</span>
              <h3>{edu.university}</h3>
              <p>
                {edu.faculty} · {edu.major}
              </p>
              <p>{edu.degree}</p>
            </div>
          </div>
          <div className="lang-card">
            <h3>
              <Languages size={17} style={{ verticalAlign: '-3px', marginRight: 8 }} />
              Языки
            </h3>
            {profile.languages.map((lang) => (
              <div className="lang-item" key={lang.name}>
                <div className="lang-top">
                  <strong>{lang.name}</strong>
                  <span>{lang.level}</span>
                </div>
                <div className="lang-bar" aria-hidden="true">
                  <i style={{ width: `${lang.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="extra-info">
          {extraInfo.map((item) => (
            <span className="pill" key={item.label}>
              <CheckCircle2 size={14} />
              {item.label}: {item.value}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-card">
          <span className="eyebrow">Контакты</span>
          <h2>Обсудим AI-задачу или роль?</h2>
          <p>
            Открыт к предложениям на позицию AI Engineer / Fullstack-разработчика. Удалённо, гибрид
            или офис; готов к переезду в Москву или Санкт-Петербург и к командировкам.
          </p>
          <div className="contact-links">
            <a className="btn btn-primary" href={`mailto:${profile.contacts.email}`}>
              <Mail size={17} />
              {profile.contacts.email}
            </a>
            <a className="btn btn-ghost" href={profile.contacts.phoneHref}>
              <Phone size={17} />
              {profile.contacts.phone}
            </a>
            <a className="btn btn-ghost" href={profile.contacts.github} target="_blank" rel="noreferrer">
              <Github size={17} />
              {profile.contacts.githubHandle}
            </a>
            <a className="btn btn-ghost" href="/resume.html" download="Кудяков_Степан_резюме.html">
              <Download size={17} />
              Резюме (HTML)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <span>© {new Date().getFullYear()} Кудяков Степан Владимирович</span>
        <span>
          Собрано на React + Vite · <a href={profile.contacts.github} target="_blank" rel="noreferrer">github.com/kudya98</a>
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <AiIntegrations />
        <LegacyProjects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
