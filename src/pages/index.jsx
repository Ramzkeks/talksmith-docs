import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  ArrowRight,
  BookOpenText,
  BracketsCurly,
  GitBranch,
  PlugsConnected,
  TerminalWindow,
} from '@phosphor-icons/react';

const copy = {
  ru: {
    title: 'Talksmith Dialogue Docs',
    description: 'Полная документация системы NPC-диалогов для Garry\'s Mod.',
    heading: 'От первой реплики до собственной интеграции',
    intro: 'Руководства для владельцев серверов, авторов диалогов и Lua-разработчиков. Каждый механизм Talksmith Dialogue разобран отдельно и связан с точным справочником API.',
    start: 'Начать работу',
    api: 'Открыть API',
    coverage: ['47 функций API', '13 интеграций', '4 runtime-темы'],
    coverageLabel: 'Возможности Talksmith Dialogue',
    pathsTitle: 'Найдите свой маршрут',
    pathsIntro: 'Документация устроена так же, как сам Talksmith Dialogue: от понятного сценария к точным деталям.',
    paths: [
      {icon: BookOpenText, title: 'Установить и настроить', text: 'Подключите аддон, выдайте права и создайте первый рабочий диалог.', href: '/getting-started/installation'},
      {icon: GitBranch, title: 'Освоить Talksmith Dialogue Studio', text: 'Узлы, ответы, переходы, Preview, Actor и диагностика графа.', href: '/studio/overview'},
      {icon: PlugsConnected, title: 'Подключить игровые системы', text: 'Встроенные интеграции, providers, переменные и правила доступности.', href: '/integrations/overview'},
      {icon: BracketsCurly, title: 'Разрабатывать на Lua', text: 'Публичный API, hooks, схема документа, безопасность и полный пример адаптера.', href: '/developers/integration-guide'},
    ],
    apiTitle: 'Справочник, которому можно доверять',
    apiText: 'Страницы функций построены как подробный технический справочник: realm, копируемая сигнатура, описание, параметры, возвраты, причины ошибок, заметки и проверяемый Lua-пример.',
    apiLink: 'Посмотреть Dialogues.Register',
    indexTitle: 'Всё находится быстро',
    indexText: 'Локальный поиск индексирует руководства и API без внешнего сервиса. Sidebar сохраняет иерархию, breadcrumbs показывают контекст, а оглавление ведёт по длинным страницам.',
  },
  en: {
    title: 'Talksmith Dialogue Docs',
    description: 'Complete documentation for the Garry\'s Mod NPC dialogue system.',
    heading: 'From the first line to a custom integration',
    intro: 'Guides for server owners, dialogue authors, and Lua developers. Every Talksmith Dialogue mechanism is documented separately and connected to an exact API reference.',
    start: 'Get started',
    api: 'Open API',
    coverage: ['47 API functions', '13 integrations', '4 runtime themes'],
    coverageLabel: 'Talksmith Dialogue coverage',
    pathsTitle: 'Choose your path',
    pathsIntro: 'The documentation follows the same logic as Talksmith Dialogue: start with a clear workflow, then move into exact details.',
    paths: [
      {icon: BookOpenText, title: 'Install and configure', text: 'Load the addon, assign permissions, and create a first working dialogue.', href: '/getting-started/installation'},
      {icon: GitBranch, title: 'Learn Talksmith Dialogue Studio', text: 'Nodes, options, transitions, Preview, Actors, and graph diagnostics.', href: '/studio/overview'},
      {icon: PlugsConnected, title: 'Connect game systems', text: 'Bundled integrations, providers, variables, and availability rules.', href: '/integrations/overview'},
      {icon: BracketsCurly, title: 'Develop with Lua', text: 'Public API, hooks, document schema, security, and a complete adapter example.', href: '/developers/integration-guide'},
    ],
    apiTitle: 'A reference you can rely on',
    apiText: 'Function pages are structured as a detailed technical reference: realm, copyable signature, description, parameters, returns, failure reasons, notes, and a verified Lua example.',
    apiLink: 'View Dialogues.Register',
    indexTitle: 'Everything stays findable',
    indexText: 'Local search indexes guides and API pages without an external service. The sidebar preserves hierarchy, breadcrumbs show context, and the table of contents handles long pages.',
  },
};

function PathRow({item}) {
  const Icon = item.icon;
  return (
    <Link className="home-path" to={item.href}>
      <span className="home-path__icon"><Icon size={23} weight="duotone" /></span>
      <span className="home-path__body"><strong>{item.title}</strong><span>{item.text}</span></span>
      <ArrowRight className="home-path__arrow" size={19} aria-hidden="true" />
    </Link>
  );
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'ru' ? 'ru' : 'en';
  const t = copy[locale];

  return (
    <Layout title={t.title} description={t.description}>
      <main className="home-main">
        <section className="home-hero">
          <div className="home-hero__copy">
            <h1>{t.heading}</h1>
            <p>{t.intro}</p>
            <div className="home-actions">
              <Link className="button button--primary" to="/getting-started/installation">{t.start}<ArrowRight size={17} /></Link>
              <Link className="button button--secondary" to="/api/overview">{t.api}</Link>
            </div>
          </div>
          <div className="home-reference" aria-label="Talksmith Dialogue API reference preview">
            <div className="home-reference__bar">
              <TerminalWindow size={18} />
              <span>Talksmith.Dialogues.Register</span>
            </div>
            <div className="home-reference__content">
              <span className="home-realm">Shared</span>
              <code><b>boolean, any, table?</b> Talksmith.Dialogues.<em>Register</em>(string id, table data, string? author, number? expected)</code>
              <div className="home-reference__rule" />
              <span className="home-reference__label">PARAMS</span>
              <p><code>id</code><span>Safe document identifier</span></p>
              <p><code>data</code><span>Dialogue document table</span></p>
              <p><code>author</code><span>Publish author</span></p>
              <p><code>expected</code><span>Expected revision</span></p>
            </div>
          </div>
        </section>

        <div className="home-stats" aria-label={t.coverageLabel}>
          {t.coverage.map((item) => <span key={item}>{item}</span>)}
        </div>

        <section className="home-section home-paths-section">
          <div className="home-section__intro">
            <span className="home-section__index">01</span>
            <h2>{t.pathsTitle}</h2>
            <p>{t.pathsIntro}</p>
          </div>
          <div className="home-paths">{t.paths.map((item) => <PathRow key={item.href} item={item} />)}</div>
        </section>

        <section className="home-section home-api-section">
          <div className="home-api-copy">
            <span className="home-section__index">02</span>
            <h2>{t.apiTitle}</h2>
            <p>{t.apiText}</p>
            <Link to="/api/dialogues/register">{t.apiLink}<ArrowRight size={16} /></Link>
          </div>
          <pre className="home-code" tabIndex="0"><code>{`local ok, result, issues = Talksmith.Dialogues.Register(
    "city_medic",
    document,
    "Server bootstrap",
    7
)

if not ok then
    print(result)
end`}</code></pre>
        </section>

        <section className="home-search-section">
          <div className="home-search-section__mark"><BookOpenText size={35} weight="duotone" /></div>
          <div><h2>{t.indexTitle}</h2><p>{t.indexText}</p></div>
        </section>
      </main>
    </Layout>
  );
}
