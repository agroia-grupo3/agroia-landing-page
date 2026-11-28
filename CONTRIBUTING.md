# Contributing

## Branches (GitFlow)

- `main`: stable code, deployed to GitHub Pages.
- `develop`: integration branch.
- `feature/<short-name>`: one branch per user story or feature, created from `develop` (for example `feature/us48-demo-request-form`, `feature/i18n-accessibility`).
- `release/<MAJOR.MINOR.PATCH>`: prepares a version, merged into `main` and back into `develop`, then tagged `v<version>`.
- `hotfix/<short-name>`: urgent fix created from `main`.

Every change goes through a pull request to `develop`.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/) in English, for example:

- `feat(i18n): add English and Quechua translations`
- `fix(a11y): link form errors to their fields`
- `refactor: rename ids and classes to English`
- `docs: describe accessibility features`

## Code

- Names in English: kebab-case for files, ids and CSS classes; camelCase for JavaScript variables and functions; UPPER_SNAKE_CASE for constants.
- HTML/CSS: Google HTML/CSS Style Guide, 2-space indentation, double quotes, no inline styles.
- No visible text written directly in scripts: add a key to `public/assets/scripts/i18n.js` (Spanish is required; English and Quechua when available) and use `data-i18n` or `i18n.t()`.
- Check every change at 375 px and at desktop width, with the keyboard only and in the three languages.
