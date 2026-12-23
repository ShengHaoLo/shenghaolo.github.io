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

Project cards currently describe portfolio categories, not verified case studies. Replace them with reviewed project details, links, images, and outcomes before presenting them as completed work. Add biography, certificates, and contact details only after confirming the exact public information.

## Structure

- `index.html` — homepage
- `_layouts/default.html` — accessible page shell and navigation
- `assets/css/style.css` — responsive technical theme
- `tests/` — Playwright browser smoke tests
- `.github/workflows/ci.yml` — build and test pipeline
