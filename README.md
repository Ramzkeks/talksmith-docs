# Talksmith Dialogue Docs

English and Russian documentation for Talksmith Dialogue, a Garry’s Mod addon for building branching NPC conversations in a visual editor.

- [Read the documentation in English](https://ramzkeks.github.io/talksmith-docs/)
- [Читать документацию на русском](https://ramzkeks.github.io/talksmith-docs/ru/)
- [Get the addon on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3768684499)
- [Browse the MIT-licensed addon source](https://github.com/Ramzkeks/talksmith_dialogue)

## Run locally

Use Node.js 22 and npm. From the repository root, install the locked dependencies and start Docusaurus.

```bash
npm ci
npm start
```

The development server starts in English by default. To work on Russian pages, run `npm start -- --locale ru`.

## Edit the documentation

| To update | Edit |
| --- | --- |
| Installation, Studio, runtime, integration, and reference guides | [`scripts/content.mjs`](scripts/content.mjs) |
| Lua API function reference | [`src/data/apiCatalog.js`](src/data/apiCatalog.js) |
| Full developer guides and VJ Base documentation | [`developer-guides/`](developer-guides/) |

Run `npm run docs:generate` after editing a source. Commit the source changes and the generated pages in [`docs/`](docs/) and [`i18n/`](i18n/). Include a brief description of how you checked the change in your pull request.

## Build and publish

```bash
npm run build
npm run serve
```

The build generates both languages in `build/`. The [GitHub Pages workflow](.github/workflows/pages.yml) publishes that output on pushes to `main` and can also be started manually from the Actions tab. It sets `SITE_URL` and `BASE_URL` for the Pages address.
