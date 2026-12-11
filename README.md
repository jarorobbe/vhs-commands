# VHS Commands

A self-hosted collection of personal tools. Finance includes a savings goal calculator that runs in the browser.

Use one Astro project with static HTML output. Each tool owns a route and shares the same layout and CSS. Build once and serve the contents of `dist/` from a web server. The static site needs no JavaScript runtime on the server.

## Run locally

Use Node.js 24.12 or newer and npm. Run `npm ci` to install dependencies and activate Husky, then `npm run dev` to start Astro. Run `npm run build` and `npm run preview` to check the static site locally. Deploy the contents of `dist/` to your web server.

## Layout

```text
src/
  pages/
    index.astro          # Launcher at /
    finance/
      index.astro        # Finance at /finance/
  layouts/
    Shell.astro          # Document, navigation and page heading
  ui/
    Button.astro
    Field.astro
    Panel.astro
  styles/
    global.css           # Tailwind import, theme tokens and base styles
  tools.ts               # List of tool names and paths
```

The launcher and navigation read the same short list in `tools.ts`. Astro derives routes from filenames. The list controls visibility and order.

## Add a tool

1. Create `src/pages/notes/index.astro` and wrap its content in `Shell`.
2. Add `{ name: "Notes", href: "/notes/" }` to `tools.ts`.

Keep tool-specific styles and browser scripts in the page initially. If a tool grows, move its helpers and components to `src/tools/notes/`. Promote a component to `ui/` when another tool needs it.

## Development tooling

Use one root configuration for all tools. Use Oxlint for linting, Oxfmt for formatting, and Husky to run the Git hooks.

- `pre-commit` runs Oxlint and checks formatting with `oxfmt --check`. Run `npm run format` to apply formatting fixes.
- `commit-msg` runs commitlint with `@commitlint/config-conventional` against Git's message file. For example, `feat(finance): add transaction filters`.

## Shared UI

Compile Tailwind CSS during the Astro build. Import `global.css` once in `Shell.astro` so every tool gets the same styles without browser-side JavaScript. Define shared colors, spacing, type sizes and radii in Tailwind's `@theme` block.

Use utilities directly for page layout. Keep control styles inside shared Astro components so a change to a button or field reaches every tool. Start with native controls. Use Button for actions, Field for a label, control and optional help or error text, and Panel for a titled section. Keep fetching and tool-specific data out of these components.

## Loading data

Render navigation, headings, controls and table headers at build time. Reserve space for results. Only pages that need live data load a browser script. Start the request as soon as the page is ready and update just the results region.

For example, the finance page can show the date filter and transaction headers immediately while fetching `/api/finance/transactions`. Show a loading state, an empty state for zero transactions, and a retry action on failure. Never display a zero balance as a loading placeholder.

Add a small same-origin API when the first tool needs private data or persistent writes. Keep credentials and personal records out of the static build. Rebuild to publish UI changes. Data changes require no rebuild.
