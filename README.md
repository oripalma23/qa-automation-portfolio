# QA Automation Portfolio

[![Playwright Tests](https://github.com/oripalma23/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/oripalma23/qa-automation-portfolio/actions/workflows/playwright.yml)

UI test automation with **Playwright + TypeScript** and performance tests with **k6**, running against public demo applications.

## What's inside

| Path | Content |
|---|---|
| `pages/` | Page Objects |
| `fixtures/` | Custom Playwright fixtures |
| `tests/ui/` | UI tests: login, cart and checkout (valid and invalid scenarios) |
| `tests/auth.setup.ts` | Logs in once and reuses the session with `storageState` |
| `performance/` | k6 smoke, load and authenticated API flow tests |
| `.github/workflows/` | CI pipeline with GitHub Actions |

## Getting started

Requirements: Node.js (LTS) and [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/) for the performance tests.

```bash
git clone https://github.com/oripalma23/qa-automation-portfolio.git
cd qa-automation-portfolio
npm ci
npx playwright install
cp .env.example .env
```

## Running the tests

```bash
npx playwright test                # UI tests on Chromium and Firefox
npx playwright show-report         # open the HTML report

k6 run performance/smoke.ts        # 5 virtual users for 20 seconds
k6 run performance/load.ts         # ramps up to 15 virtual users
k6 run performance/api-flow.ts     # login with token and per-endpoint thresholds
```

The load and API flow tests define thresholds for p95 response time and error rate. If a threshold is not met, k6 exits with an error, so it can fail a pipeline.

## Continuous integration

Playwright tests run on every push and pull request to `main`. Credentials are stored as GitHub Secrets, and the HTML report is saved as an artifact.

## Next steps

- API tests with Playwright
- Network mocking

## Author

**Oriana Palma** – QA Engineer