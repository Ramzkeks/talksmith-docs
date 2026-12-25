# Talksmith Docs

English and Russian documentation for two Garry’s Mod addons: Talksmith Dialogue (NPC conversations) and Talksmith Quests (quests). The start page lets the reader choose the addon.

- [Read the documentation in English](https://ramzkeks.github.io/talksmith-docs/)
- [Читать документацию на русском](https://ramzkeks.github.io/talksmith-docs/ru/)

| Addon | Documentation | Source |
| --- | --- | --- |
| Talksmith Dialogue | [/dialogue](https://ramzkeks.github.io/talksmith-docs/dialogue) | [GitHub](https://github.com/Ramzkeks/talksmith_dialogue), [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3768684499) |
| Talksmith Quests | [/quests](https://ramzkeks.github.io/talksmith-docs/quests) | [GitHub](https://github.com/Ramzkeks/talksmith_quests), [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3863252702) |

## Run locally

Use Node.js 22 and npm. From the repository root, install the locked dependencies and start Docusaurus.

```bash
npm ci
npm start
```

The development server starts in English by default. To work on Russian pages, run `npm start -- --locale ru`. Search and redirects work only in a built site.

## Edit the documentation

| To update | Edit |
| --- | --- |
| Talksmith Quests, English | [`docs/quests/`](docs/quests/) |
| Talksmith Quests, Russian | [`i18n/ru/docusaurus-plugin-content-docs/current/quests/`](i18n/ru/docusaurus-plugin-content-docs/current/quests/) |
| Talksmith Dialogue: installation, Studio, runtime, integration, and reference guides | [`scripts/content.mjs`](scripts/content.mjs) |
| Talksmith Dialogue: Lua API function reference | [`src/data/apiCatalog.js`](src/data/apiCatalog.js) |
| Talksmith Dialogue: full developer guides and VJ Base | [`developer-guides/`](developer-guides/) |
| Start page | [`src/pages/index.jsx`](src/pages/index.jsx) |

The Quests pages are edited directly. The Dialogue pages in `docs/dialogue/` and their Russian copies are generated: do not edit them by hand. Run `npm run docs:generate` after editing a source, and commit the source together with the generated pages. Include a brief description of how you checked the change in your pull request.

## Build and publish

```bash
npm run build
npm run serve
```

The build generates both languages in `build/`. The [GitHub Pages workflow](.github/workflows/pages.yml) publishes that output on pushes to `main` and can also be started manually from the Actions tab. It sets `SITE_URL` and `BASE_URL` for the Pages address.

Dialogue pages used to be at the site root, for example `/studio/overview`. Those addresses redirect to `/dialogue/…`; the rules are in [`docusaurus.config.js`](docusaurus.config.js).
