# Testing the portfolio

Use Node.js 26 from [Client/.nvmrc](../Client/.nvmrc) and install dependencies with `npm ci` from `Client/`. Run the full [required local checks](../AGENTS.md#verify-changes) from that directory in the order shown.

## Choose checks for the change

| Check | Working directory and command | Coverage and prerequisites |
| --- | --- | --- |
| Jest | `Client/` · `npm run test:unit` | Component utilities such as project image loading |
| Project content | Repository root · `node --test Client/tests/projects.test.mjs` | Published content, validation failures, and retired URLs |
| Static server and Node deployment tests | Repository root · `node --test scripts/*.test.mjs` | Static serving and legacy poller behavior. Build `Client/out/` first and have Python 3 available for installer coverage in the server tests. |
| Python release tests | Repository root · `python3 -B -m unittest discover -s scripts/pi -p 'test_*.py'` | Pi release, installer, and pull tooling using local test fixtures |
| Browser tests | `Client/` · `npm run test:e2e` | Build first and install Chromium, Firefox and WebKit with `npx playwright install chromium firefox webkit`. Linux hosts missing system libraries can use `--with-deps` during installation. |

Use scoped Node test paths so discovery excludes legacy tests under `ARCHIVE/`.

## Browser coverage

The [Playwright projects](../Client/playwright.config.ts) share the [static server](../scripts/serve.mjs) on loopback port 4173 and use reduced motion by default.

- [Desktop flows](../Client/tests/e2e/portfolio.spec.ts) cover project filtering, technical notes, contact navigation and recovery from unknown URLs.
- [Responsive checks](../Client/tests/e2e/responsive.spec.ts) use touch at 390×844, 768×1024 and 844×390. They check page overflow, navigation, filtering and opening a case study. Resizing around 46rem and 64rem verifies navigation wrapping, keyboard selection and the switch between the project picker and buttons. Firefox uses touch and viewport sizing without mobile emulation. WebKit coverage does not certify Safari on Apple hardware.
- [Motion checks](../Client/tests/e2e/motion.spec.ts) exercise section entrances and hover and focus feedback with motion enabled, then verify that reduced motion keeps content visible and the ambient artwork still.

Use `npm run test:e2e -- --list` to inspect discovery and `npm run test:e2e -- --project=webkit` to isolate one engine. For UI changes, also exercise the affected flow with keyboard navigation and both motion preferences. See the relevant [module guide](../AGENTS.md#choose-context-by-task) for feature-specific scenarios.

## CI and release verification

[Verify and package Portfolio](../.github/workflows/ci.yml) runs on pull requests and pushes to `development` and `main`. It runs lint, type checks, Jest, the static build, scoped Node tests, Python tests, and Playwright against the export. CI builds with the production origin and enables indexing on `main`.

All three engines must pass before packaging. CI also requires passing `@desktop` and `@responsive` coverage from each engine. Reproduce that check from `Client/` with `npm run test:e2e -- --reporter=list,./playwright-coverage.cjs`. Failed tests retain screenshots and traces in `Client/test-results/`. CI uploads them separately under `playwright-failures-<run ID>-<attempt>` for seven days. Open a downloaded trace with `npx playwright show-trace <path-to-trace.zip>`. Keep test data suitable for public diagnostics.

The [deployment guide](deployment.md#how-a-pi-release-qualifies) owns release artifact eligibility, Pi migration rehearsals, and recovery. Use its [production-like verification commands](deployment.md#verify-changes-locally) when testing release settings locally.
