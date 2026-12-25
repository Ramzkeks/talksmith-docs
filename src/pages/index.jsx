import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ArrowRight, LinkSimple} from '@phosphor-icons/react';

const copy = {
  ru: {
    title: 'Документация',
    description: 'Документация аддонов Talksmith Dialogue и Talksmith Quests для Garry\'s Mod.',
    heading: 'Документация Talksmith',
    intro: 'Два аддона для Garry\'s Mod: диалоги с NPC и квесты. Выберите, о чём хотите почитать.',
    products: [
      {
        name: 'Talksmith Dialogue',
        text: 'Разговоры с NPC: реплики, ответы игрока, условия, действия и темы оформления.',
        image: '/img/home/dialogue.jpg',
        alt: 'Разговор с NPC и варианты ответа игрока',
        href: '/dialogue',
        open: 'Читать про диалоги',
        links: [
          ['Установка', '/dialogue/getting-started/installation'],
          ['Первый диалог', '/dialogue/getting-started/first-dialogue'],
          ['Редактор', '/dialogue/studio/overview'],
          ['Lua API', '/dialogue/api/overview'],
        ],
      },
      {
        name: 'Talksmith Quests',
        text: 'Квесты: шаги, цели, враги, транспорт, ветвления, награды, журнал и метки.',
        image: '/img/home/quests.jpg',
        alt: 'Игрок выполняет боевую цель квеста в переулке',
        href: '/quests',
        open: 'Читать про квесты',
        links: [
          ['Установка', '/quests/getting-started/installation'],
          ['Первый квест', '/quests/getting-started/quick-start'],
          ['Цели', '/quests/building/goals'],
          ['Действия', '/quests/building/actions'],
        ],
      },
    ],
    togetherTitle: 'Стоят оба аддона?',
    togetherText: 'Диалог может выдать квест, засчитать цель и принять готовое задание.',
    togetherLink: 'Как связать квесты и диалоги',
  },
  en: {
    title: 'Documentation',
    description: 'Documentation for the Talksmith Dialogue and Talksmith Quests addons for Garry\'s Mod.',
    heading: 'Talksmith documentation',
    intro: 'Two addons for Garry\'s Mod: NPC dialogues and quests. Choose what you want to read about.',
    products: [
      {
        name: 'Talksmith Dialogue',
        text: 'NPC conversations: lines, player responses, conditions, actions, and themes.',
        image: '/img/home/dialogue.jpg',
        alt: 'A conversation with an NPC and the player\'s responses',
        href: '/dialogue',
        open: 'Read about dialogues',
        links: [
          ['Installation', '/dialogue/getting-started/installation'],
          ['First dialogue', '/dialogue/getting-started/first-dialogue'],
          ['Studio', '/dialogue/studio/overview'],
          ['Lua API', '/dialogue/api/overview'],
        ],
      },
      {
        name: 'Talksmith Quests',
        text: 'Quests: steps, goals, enemies, vehicles, branches, rewards, a journal, and markers.',
        image: '/img/home/quests.jpg',
        alt: 'A player completes a fight goal in an alley',
        href: '/quests',
        open: 'Read about quests',
        links: [
          ['Installation', '/quests/getting-started/installation'],
          ['First quest', '/quests/getting-started/quick-start'],
          ['Goals', '/quests/building/goals'],
          ['Actions', '/quests/building/actions'],
        ],
      },
    ],
    togetherTitle: 'Using both addons?',
    togetherText: 'A dialogue can give a quest, count a goal, and accept a finished quest.',
    togetherLink: 'How to connect quests and dialogues',
  },
};

function Product({item}) {
  return (
    <article className="home-product">
      <Link className="home-product__main" to={item.href}>
        <img src={useBaseUrl(item.image)} alt={item.alt} width="1200" height="675" />
        <span className="home-product__body">
          <Heading as="h2">{item.name}</Heading>
          <span className="home-product__text">{item.text}</span>
          <span className="home-product__open">{item.open}<ArrowRight size={18} aria-hidden="true" /></span>
        </span>
      </Link>
      <ul className="home-product__links">
        {item.links.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}
      </ul>
    </article>
  );
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const t = copy[i18n.currentLocale === 'ru' ? 'ru' : 'en'];

  return (
    <Layout title={t.title} description={t.description}>
      <main className="home-main">
        <header className="home-header">
          <Heading as="h1">{t.heading}</Heading>
          <p>{t.intro}</p>
        </header>
        <div className="home-products">
          {t.products.map((item) => <Product key={item.href} item={item} />)}
        </div>
        <aside className="home-together">
          <LinkSimple size={26} aria-hidden="true" />
          <p><strong>{t.togetherTitle}</strong> {t.togetherText}</p>
          <Link to="/quests/integrations/dialogue">{t.togetherLink}<ArrowRight size={16} aria-hidden="true" /></Link>
        </aside>
      </main>
    </Layout>
  );
}
