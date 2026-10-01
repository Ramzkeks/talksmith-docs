const {themes: prismThemes} = require('prism-react-renderer');

const config = {
  title: 'Talksmith Dialogue Docs',
  tagline: 'Complete documentation for Talksmith Dialogue',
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
      {name: 'keywords', content: 'Talksmith Dialogue, Garry\'s Mod, dialogue editor, NPC, Lua, API'},
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Talksmith Dialogue',
      logo: {alt: 'Talksmith Dialogue', src: 'img/favicon.svg'},
      hideOnScroll: false,
      items: [
        {to: '/getting-started/installation', label: 'Start', position: 'left'},
        {to: '/studio/overview', label: 'Studio', position: 'left'},
        {to: '/integrations/overview', label: 'Integrations', position: 'left'},
        {to: '/developers/integration-guide', label: 'Developers', position: 'left'},
        {to: '/api/overview', label: 'API', position: 'left'},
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
            {label: 'Getting started', to: '/getting-started/installation'},
            {label: 'Talksmith Dialogue Studio', to: '/studio/overview'},
          ],
        },
        {
          title: 'Development',
          items: [
            {label: 'API', to: '/api/overview'},
            {label: 'Integration guide', to: '/developers/integration-guide'},
          ],
        },
      ],
      copyright: `Talksmith Dialogue ${new Date().getFullYear()}.`,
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
