# Sheng-Hao — Portfolio

A personal portfolio built with Jekyll and a responsive technical visual system.

## Local development

Requirements: Ruby, Bundler, and Node.js.

```sh
bundle install
npm install
bundle exec jekyll serve
```

Open http://127.0.0.1:4000.

## Validation

```sh
bundle exec jekyll build
npx playwright install chromium
npm test
```

Playwright checks homepage content, section navigation, keyboard skip-link access, and horizontal overflow on desktop and mobile Chromium viewports.

## Content policy

Homepage cards link to selected project entries on the work page. Content distinguishes ongoing development, merged team contributions, private work, and completed public work. Descriptions should remain evidence-based: do not invent dates, metrics, credentials, outcomes, or confidential implementation details.

## Structure

- `index.html` — homepage
- `_layouts/default.html` — accessible page shell and navigation
- `assets/css/portfolio.css` — responsive technical theme
- `tests/` — Playwright browser smoke tests
- `.github/workflows/ci.yml` — build and test pipeline
