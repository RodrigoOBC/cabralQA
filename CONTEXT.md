# cabralQA test context

## Playwright

- UI tests use page-level POM, following [playwright-pom-standards](https://github.com/RodrigoOBC/qa-skills/tree/main/skills/playwright-pom-standards). Use `tests/fixtures/portfolio.ts` for the page objects; they own selectors and UI actions, and the specs own assertions. There is no component or base-page layer.
- `PortfolioSite` covers site-wide navigation and the mobile menu. Reuse `HomePage`, `BlogIndexPage`, `ArticlePage`, `ArchivePage`, and `ResumePage` for their respective screens. Use the built-in Playwright fixtures directly in content and HTTP route tests; those cases do not need a browser page.
- Keep keyboard sequences and accessibility assertions visible in the spec. Clipboard cases use opt-in fixtures for permission setup or for simulating an unavailable clipboard.

## Running the suite

- Run `npm ci`, `npx playwright install chromium`, `npm run build`, `npm run typecheck`, then `npm run test:e2e`. The Playwright config starts the production Next.js server.
- To run a focused check, use `npm run test:e2e -- tests/resume.spec.ts` or select a scenario with `-g`.
- The responsive reference screenshot test writes to `docs/implementation/screenshots/`. Review those changes separately from test refactors.

## Playwright settings

`config/settings.ts` reads environment values supplied by the shell or CI. No extra dotenv loader is needed.

- `PLAYWRIGHT_BASE_URL`: optional site URL used by the browser, request fixture and web-server readiness check.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`: optional path to an alternative Chromium executable.
- `CI`: when set to a non-empty value, Playwright starts its own server instead of reusing an existing one.
