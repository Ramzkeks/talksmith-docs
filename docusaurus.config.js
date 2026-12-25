const {themes: prismThemes} = require('prism-react-renderer');

const oldCategories = {
  'talksmith-studio': 'studio',
  'integrations-1': 'api-integrations',
  version: 'api-api',
  configuration: 'api-config',
  dialogues: 'api-dialogues',
  actors: 'api-actors',
  actions: 'api-actions',
  conditions: 'api-conditions',
  validation: 'api-validation',
  providers: 'api-providers',
  utilities: 'api-utils',
};
for (const name of ['getting-started', 'runtime', 'concepts', 'integrations', 'developers', 'reference', 'api']) {
  oldCategories[name] = name;
}

const config = {
  title: 'Talksmith Docs',
  tagline: 'Documentation for Talksmith Dialogue and Talksmith Quests',
  favicon: 'img/favicon.svg',
  url: process.env.SITE_URL || 'https://talksmith.dev',
  baseUrl: process.env.BASE_URL || '/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  organizationName: 'talksmith',
  projectName: 'talksmith-docs',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en-US'},
      ru: {label: 'Русский', htmlLang: 'ru-RU'},
    },
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/intro', to: '/dialogue'},
          ...Object.entries(oldCategories).map(([from, to]) => ({
            from: `/category/${from}`,
            to: `/dialogue/category/${to}`,
          })),
        ],
        createRedirects(path) {
          if (!path.startsWith('/dialogue/') || path.startsWith('/dialogue/category/')) return undefined;
          return path.slice('/dialogue'.length);
        },
      },
    ],
  ],
  themes: [
    [
      require.resolve('@cmfcmf/docusaurus-search-local'),
      {
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        indexDocSidebarParentCategories: 2,
        includeParentCategoriesInPageTitle: true,
        language: ['ru', 'en'],
        maxSearchResults: 10,
      },
    ],
  ],
  themeConfig: {
    image: 'img/social-card.svg',
    metadata: [
      {name: 'theme-color', content: '#3db8c5'},
      {name: 'keywords', content: 'Talksmith Dialogue, Talksmith Quests, Garry\'s Mod, dialogue editor, quest editor, NPC, Lua, API'},
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Talksmith Docs',
      logo: {alt: 'Talksmith', src: 'img/favicon.svg'},
      hideOnScroll: false,
      items: [
        {type: 'docSidebar', sidebarId: 'dialogue', label: 'Dialogue', position: 'left'},
        {type: 'docSidebar', sidebarId: 'quests', label: 'Quests', position: 'left'},
        {type: 'localeDropdown', position: 'right'},
        {type: 'search', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Talksmith Dialogue',
          items: [
            {label: 'Install Dialogue', to: '/dialogue/getting-started/installation'},
            {label: 'Dialogue Studio', to: '/dialogue/studio/overview'},
            {label: 'Lua API', to: '/dialogue/api/overview'},
          ],
        },
        {
          title: 'Talksmith Quests',
          items: [
            {label: 'Install Quests', to: '/quests/getting-started/installation'},
            {label: 'Goals', to: '/quests/building/goals'},
            {label: 'Actions', to: '/quests/building/actions'},
          ],
        },
        {
          title: 'Download',
          items: [
            {label: 'Dialogue on Steam Workshop', href: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3768684499'},
            {label: 'Quests on Steam Workshop', href: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3863252702'},
            {label: 'Dialogue on GitHub', href: 'https://github.com/Ramzkeks/talksmith_dialogue'},
            {label: 'Quests on GitHub', href: 'https://github.com/Ramzkeks/talksmith_quests'},
          ],
        },
      ],
      copyright: `Talksmith ${new Date().getFullYear()}.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['lua', 'json', 'bash'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  },
};

module.exports = config;
