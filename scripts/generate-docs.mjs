import {existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {pages} from './content.mjs';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const siteDir = resolve(scriptDir, '..');
const guideRoot = join(siteDir, 'developer-guides');
const enRoot = join(siteDir, 'docs', 'dialogue');
const ruRoot = join(siteDir, 'i18n', 'ru', 'docusaurus-plugin-content-docs', 'current', 'dialogue');
const utf8 = 'utf8';

function ensureDirectory(path) {
  mkdirSync(path, {recursive: true});
}

function write(path, content) {
  ensureDirectory(dirname(path));
  writeFileSync(path, content.replace(/\r\n/g, '\n').trimEnd() + '\n', utf8);
}

function yamlText(value) {
  return JSON.stringify(String(value));
}

function frontmatter(page, locale) {
  const title = page.title[locale] || page.title.en;
  const description = page.description[locale] || page.description.en;
  return `---\ntitle: ${yamlText(title)}\ndescription: ${yamlText(description)}\nsidebar_position: ${page.position}\n${page.label ? `sidebar_label: ${yamlText(page.label[locale])}\n` : ''}${page.slug ? `slug: ${page.slug}\n` : ''}---\n\n`;
}

const vjPage = {
  path: 'integrations/vj-base.md', position: 4,
  title: {en: 'VJ Base', ru: 'VJ Base'},
  description: {en: 'Optional VJ NPC dialogue, spawning, and personal combat.', ru: 'Необязательная интеграция VJ NPC: диалоги, спавн и персональные бои.'},
  content: {
    en: readFileSync(join(guideRoot, 'vj-base.en.md'), utf8),
    ru: readFileSync(join(guideRoot, 'vj-base.ru.md'), utf8),
  },
};

for (const page of [...pages, vjPage]) {
  write(join(enRoot, page.path), frontmatter(page, 'en') + page.content.en);
  write(join(ruRoot, page.path), frontmatter(page, 'ru') + page.content.ru);
}

const categories = [
  ['getting-started', 2, 'Начало работы', 'Getting started', 'Установка и первый диалог.', 'Installation and the first dialogue.'],
  ['studio', 3, 'Talksmith Dialogue Studio', 'Talksmith Dialogue Studio', 'Визуальный редактор.', 'Visual editor.'],
  ['runtime', 4, 'Runtime', 'Runtime', 'Разговор в игровом мире.', 'Conversation in the game world.'],
  ['concepts', 5, 'Концепции', 'Concepts', 'Схема, логика и хранение.', 'Schema, logic, and persistence.'],
  ['integrations', 6, 'Интеграции', 'Integrations', 'Адаптеры игровых систем.', 'Game system adapters.'],
  ['developers', 7, 'Разработчикам', 'Developers', 'Архитектура и расширение.', 'Architecture and extension.'],
  ['reference', 8, 'Справочник', 'Reference', 'Каталоги и лимиты.', 'Catalogs and limits.'],
  ['api', 9, 'API', 'API', 'Публичный Lua API.', 'Public Lua API.'],
];

function categoryData(label, position, description, collapsed = true, key) {
  return JSON.stringify({label, position, collapsed, key, link: {type: 'generated-index', description, slug: `/dialogue/category/${key.replace(/^section-/, '')}`}}, null, 2);
}

for (const [directory, position, ruLabel, enLabel, ruDescription, enDescription] of categories) {
  write(join(enRoot, directory, '_category_.json'), categoryData(enLabel, position, enDescription, directory !== 'getting-started', 'section-' + directory));
  write(join(ruRoot, directory, '_category_.json'), categoryData(ruLabel, position, ruDescription, directory !== 'getting-started', 'section-' + directory));
}

const catalogSource = readFileSync(join(siteDir, 'src', 'data', 'apiCatalog.js'), utf8);
const apiEntries = [];
const entryPattern = /id: '([^']+)', group: '([^']+)', slug: '([^']+)', name: '([^']+)'/g;
let match;
while ((match = entryPattern.exec(catalogSource)) !== null) {
  apiEntries.push({id: match[1], group: match[2], slug: match[3], name: match[4]});
}

if (apiEntries.length < 40) {
  throw new Error(`Expected at least 40 API entries, found ${apiEntries.length}`);
}

const groupLabels = {
  api: ['Версия', 'Version'],
  config: ['Конфигурация', 'Configuration'],
  dialogues: ['Диалоги', 'Dialogues'],
  actors: ['Actor', 'Actors'],
  actions: ['Действия', 'Actions'],
  conditions: ['Условия', 'Conditions'],
  validation: ['Валидация', 'Validation'],
  integrations: ['Интеграции', 'Integrations'],
  providers: ['Providers', 'Providers'],
  utils: ['Утилиты', 'Utilities'],
};

const groupOrder = Object.keys(groupLabels);
for (const [index, group] of groupOrder.entries()) {
  const [ruLabel, enLabel] = groupLabels[group];
  write(join(enRoot, 'api', group, '_category_.json'), categoryData(enLabel, index + 2, enLabel + ' functions.', true, 'api-' + group));
  write(join(ruRoot, 'api', group, '_category_.json'), categoryData(ruLabel, index + 2, 'Функции ' + ruLabel + '.', true, 'api-' + group));
}

const groupPositions = new Map();
for (const entry of apiEntries) {
  const position = (groupPositions.get(entry.group) || 0) + 1;
  groupPositions.set(entry.group, position);
  const shortName = entry.name.replace(/^Talksmith\./, '');
  const ruDescription = `Справочник функции ${entry.name}: realm, сигнатура, параметры, возвраты и пример.`;
  const enDescription = `${entry.name} reference: realm, signature, parameters, returns, and example.`;
  const body = `import ApiFunction from '@site/src/components/ApiFunction';\n\n<ApiFunction id="${entry.id}" />`;
  const ruPage = {title: {ru: shortName}, description: {ru: ruDescription}, position};
  const enPage = {title: {en: shortName}, description: {en: enDescription}, position};
  write(join(ruRoot, 'api', entry.group, `${entry.slug}.mdx`), frontmatter(ruPage, 'ru') + body);
  write(join(enRoot, 'api', entry.group, `${entry.slug}.mdx`), frontmatter(enPage, 'en') + body);
}

function fullGuide(locale) {
  const sourceName = locale === 'ru' ? 'developer-guide.ru.md' : 'developer-guide.en.md';
  const source = readFileSync(join(guideRoot, sourceName), utf8)
    .replace(/^# .*?\n+/, '')
    .replace(/```mermaid/g, '```text')
    .replace(/^\[[^\n]+\]\(developer-guide\.(?:en|ru)\.md\).*$/m, '');
  const page = {
    title: locale === 'ru' ? {ru: 'Полное руководство разработчика'} : {en: 'Complete developer guide'},
    description: locale === 'ru'
      ? {ru: 'Полная архитектура, API, интеграции, providers, hooks и checklist.'}
      : {en: 'Complete architecture, API, integrations, providers, hooks, and checklist.'},
    position: 6,
  };
  return frontmatter(page, locale) + source;
}

write(join(enRoot, 'developers', 'complete-guide.md'), fullGuide('en'));
write(join(ruRoot, 'developers', 'complete-guide.md'), fullGuide('ru'));

const navbarRu = {
  title: {message: 'Talksmith Docs', description: 'The title in the navbar'},
  'logo.alt': {message: 'Talksmith', description: 'The alt text of navbar logo'},
  'item.label.Dialogue': {message: 'Диалоги', description: 'Navbar item with label Dialogue'},
  'item.label.Quests': {message: 'Квесты', description: 'Navbar item with label Quests'},
};

const footerRu = {
  'link.title.Talksmith Dialogue': {message: 'Talksmith Dialogue', description: 'Footer link column title'},
  'link.title.Talksmith Quests': {message: 'Talksmith Quests', description: 'Footer link column title'},
  'link.title.Download': {message: 'Скачать', description: 'Footer link column title'},
  'link.item.label.Install Dialogue': {message: 'Установка', description: 'Footer link item'},
  'link.item.label.Dialogue Studio': {message: 'Редактор', description: 'Footer link item'},
  'link.item.label.Lua API': {message: 'Lua API', description: 'Footer link item'},
  'link.item.label.Install Quests': {message: 'Установка', description: 'Footer link item'},
  'link.item.label.Goals': {message: 'Цели', description: 'Footer link item'},
  'link.item.label.Actions': {message: 'Действия', description: 'Footer link item'},
  'link.item.label.Dialogue on Steam Workshop': {message: 'Dialogue в Steam Workshop', description: 'Footer link item'},
  'link.item.label.Quests on Steam Workshop': {message: 'Quests в Steam Workshop', description: 'Footer link item'},
  'link.item.label.Dialogue on GitHub': {message: 'Dialogue на GitHub', description: 'Footer link item'},
  'link.item.label.Quests on GitHub': {message: 'Quests на GitHub', description: 'Footer link item'},
  copyright: {message: `Talksmith ${new Date().getFullYear()}.`, description: 'Footer copyright'},
};

write(join(siteDir, 'i18n', 'ru', 'docusaurus-theme-classic', 'navbar.json'), JSON.stringify(navbarRu, null, 2));
write(join(siteDir, 'i18n', 'ru', 'docusaurus-theme-classic', 'footer.json'), JSON.stringify(footerRu, null, 2));

const sidebarRu = {};
for (const product of ['dialogue', 'quests']) {
  const root = join(ruRoot, '..', product);
  for (const entry of readdirSync(root, {recursive: true, withFileTypes: true}).sort((a, b) => join(a.parentPath, a.name) < join(b.parentPath, b.name) ? -1 : 1)) {
    const path = join(entry.parentPath, entry.name, '_category_.json');
    if (!entry.isDirectory() || !existsSync(path)) continue;
    const category = JSON.parse(readFileSync(path, utf8));
    const id = `sidebar.${product}.category.${category.key}`;
    sidebarRu[id] = {message: category.label};
    sidebarRu[`${id}.link.generated-index.description`] = {message: category.link.description};
  }
}
write(join(ruRoot, '..', '..', 'current.json'), JSON.stringify(sidebarRu, null, 2));

console.log(`Generated ${pages.length + apiEntries.length + 2} Talksmith Dialogue pages in Russian and English.`);
