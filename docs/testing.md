# Testing the portfolio

Use Node.js 26 from [Client/.nvmrc](../Client/.nvmrc) and install dependencies with `npm ci` from `Client/`. Run the full [required local checks](../AGENTS.md#verify-changes) from that directory in the order shown.

## Choose checks for the change

| Check | Working directory and command | Coverage and prerequisites |
| --- | --- | --- |
| Jest | `Client/` · `npm run test:unit` | Component utilities such as project image loading |
| Project content | Repository root · `node --test Client/tests/projects.test.mjs` | Published content, validation failures, and retired URLs |
| Static server and Node deployment tests | Repository root · `node --test scripts/*.test.mjs` | Static serving and legacy poller behavior. Build `Client/out/` first and have Python 3 available for installer coverage in the server tests. |
| Python release tests | Repository root · `python3 -B -m unittest discover -s scripts/pi -p 'test_*.py'` | Pi release, installer, and pull tooling using local test fixtures |
| Browser tests | `Client/` · `npm run test:e2e` | Browsing projects by domain, opening a note, contact navigation, and unknown project URLs. Build first and install Chromium with `npx playwright install --only-shell chromium`. |

Use scoped Node test paths so discovery excludes legacy tests under `ARCHIVE/`. Browser tests start the [static server](../scripts/serve.mjs) on loopback port 4173 and use reduced motion by default. For UI changes, also exercise the affected flow on narrow and wide viewports, with keyboard navigation and both motion preferences. See the relevant [module guide](../AGENTS.md#choose-context-by-task) for feature-specific scenarios.

## CI and release verification

[Verify and package Portfolio](../.github/workflows/ci.yml) runs on pull requests and pushes to `development` and `main`. It runs lint, type checks, Jest, the static build, scoped Node tests, Python tests, and Playwright against the export. CI builds with the production origin and enables indexing on `main`.

The [deployment guide](deployment.md#how-a-pi-release-qualifies) owns release artifact eligibility, Pi migration rehearsals, and recovery. Use its [production-like verification commands](deployment.md#verify-changes-locally) when testing release settings locally.
