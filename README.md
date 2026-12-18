# VHS Commands

A self-hosted collection of personal tools. The launcher serves static HTML and Finance runs its savings goal calculator in the browser.

## Local development

Use Node.js 24.12 or newer and npm 11.16. Run `npm ci` at the root to install the workspaces and activate Husky.

| Command                | Purpose                                           |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start all three Astro dev servers                 |
| `npm run build`        | Build static output for all three apps            |
| `npm run lint`         | Run Oxlint across the workspaces                  |
| `npm run format:check` | Check root formatting with Oxfmt                  |
| `npm run format`       | Apply formatting                                  |
| `npm run check`        | Run Astro type checks                             |
| `npm run test:e2e`     | Build the playground and run its Playwright tests |

During development, open `http://localhost:4321/` for the launcher, `http://localhost:4322/finance/` for Finance or `http://localhost:4323/` for the playground. Install Playwright's Chromium headless shell with `PLAYWRIGHT_SKIP_BROWSER_GC=1 npm exec --workspace @vhs/playground -- playwright install chromium --only-shell`. The visual baseline uses bundled headless Chromium on Apple silicon macOS 27.2.1 at an 800 × 640 viewport. The functional checks run on all supported Playwright platforms.

Husky runs Syncpack, lint and formatting checks before commits. Commit messages follow Conventional Commits, for example `feat(finance): add transaction filters`.

Use exact versions in `dependencies` and tilde ranges in `devDependencies`. Peer dependencies keep compatibility ranges. Run `npm run deps:check` to validate the manifests or `npm run deps:fix` to fix them, then run `npm install` to refresh the lockfile.

## Workspaces

| Location                     | Responsibility                                 |
| ---------------------------- | ---------------------------------------------- |
| `apps/commands`              | Launcher and registry in `src/tools.ts`        |
| `apps/finance`               | Savings calculator                             |
| `apps/playground`            | Shared UI examples and Playwright coverage     |
| `packages/ui`                | Button, Field, Panel and shared Tailwind theme |
| `packages/typescript-config` | Shared TypeScript base and Astro presets       |
| `packages/oxlint-config`     | Shared Oxlint rules                            |

Apps import Astro components from `@vhs/ui` and load `@vhs/ui/styles.css` once. The shared stylesheet scans its component sources with Tailwind's `@source`.

## Serve both apps

Publish the contents of `apps/commands/dist/` at `/` and the contents of `apps/finance/dist/` at `/finance/` on the same origin. Finance's Astro base is `/finance`, so its generated assets resolve under `/finance/_astro/`.

After `npm run build`, stage both static outputs to exercise navigation on one origin:

```sh
preview_dir="$(mktemp -d)"
mkdir "$preview_dir/finance"
cp -R apps/commands/dist/. "$preview_dir/"
cp -R apps/finance/dist/. "$preview_dir/finance/"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$preview_dir"
```

Open `http://127.0.0.1:8080/` and follow the Finance link. The VHS Commands brand in Finance returns to the launcher.

## Add a tool

1. Create a workspace under `apps/` using Finance as a template. Give it a unique package name, development port and Astro base path.
2. Keep the tool's pages, app settings and browser code in that workspace. Import shared controls and styles from `@vhs/ui`.
3. Add the tool's name and public path to `apps/commands/src/tools.ts`.
4. Run `npm install` at the root to update the shared lockfile and mount the new app's static output at its base path.
