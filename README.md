# Talksmith Dialogue documentation website

The site uses Docusaurus 3.x with a custom Talksmith Dialogue theme and local search. The project is pinned to Docusaurus 3.10.2 for compatibility with the current Webpack toolchain.

## Local development

~~~bash
npm install
npm start
~~~

The default locale is English. Docusaurus serves Russian under <code>/ru/</code>.

## Production build

~~~bash
npm run build
npm run serve
~~~

Set <code>SITE_URL</code> and <code>BASE_URL</code> when deploying below a custom domain or repository subpath.

## GitHub Pages

This repository includes <code>.github/workflows/pages.yml</code>. It installs the pinned dependencies, builds both locales, and deploys the static <code>build</code> directory with the official GitHub Pages actions.

After pushing the repository:

1. Open <strong>Settings - Pages</strong> on GitHub.
2. Select <strong>GitHub Actions</strong> as the source.
3. Push to <code>main</code> or run the workflow manually from the Actions tab.

For a normal project repository, the workflow publishes to <code>https://OWNER.github.io/REPOSITORY/</code>. For a repository named <code>OWNER.github.io</code>, it publishes at the domain root. The required Docusaurus <code>SITE_URL</code> and <code>BASE_URL</code> values are calculated automatically.

## Content sources

- focused guides live in <code>scripts/content.mjs</code>;
- function metadata lives in <code>src/data/apiCatalog.js</code>;
- <code>scripts/generate-docs.mjs</code> writes localized Markdown and MDX;
- bilingual VJ Base guide sources live in <code>developer-guides/vj-base.en.md</code> and <code>developer-guides/vj-base.ru.md</code>;
- the complete developer guides are stored in <code>developer-guides</code> and imported during generation.

Generated pages are committed so the documentation can be inspected without running the generator. Run <code>npm run docs:generate</code> after changing content or API metadata.
