# ControlTest

This project contains **UI and API tests** using Playwright with TypeScript.

## Install dependencies

```bash
npm install
```

## Run tests

### Run all UI tests

```bash
npm run test:ui
```

### Run UI tests in debug mode (Playwright Inspector)

```bash
npm run test:ui:debug
```

### Run API tests (single browser/project)

```bash
npm run test:api
```

## Classic Playwright commands

Run all tests:

```bash
npx playwright test
```

Run only tests in a specific folder:

```bash
npx playwright test tests/ui
npx playwright test tests/api
```

Show HTML report:

```bash
npx playwright show-report
```

Run tests with debugging or tracing:

```bash
npx playwright test --debug
npx playwright test --trace on-first-retry
```

## Project structure

```
/src                    # Page objects and API clients
/tests/ui               # UI tests
/tests/api              # API tests
/playwright.config.ts
/tsconfig.json
/package.json
```
