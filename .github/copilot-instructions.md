## Copilot / AI Agent Instructions

Purpose: help an AI coding agent quickly understand, navigate, and modify this project (static, RTL Arabic site for a VPS product).

- **Big picture**: This is a small static website served as ES modules. `index.html` is the single page shell; JavaScript modules under `js/` implement pages, services and shared utilities. There is no bundler in the repo.

- **Entry points**: `index.html` loads `js/app.js` as a module (`<script type="module">`). Expect ESM imports and relative paths (must be served over HTTP).

- **Major components**:
  - `js/app.js` — application bootstrap and global behaviors (smooth scroll, mobile menu, console logs).
  - `js/pages/home.js` — Home page UI and the interactive simulator (event handlers, animations, pricing UI).
  - `js/services/pricing.js` — pricing/business logic and plan definitions (use for price calculations or migration to backend).
  - `js/core/state.js` — global state object and helpers (`getState`, `setState`, `updateState`, `calculatePrice`).
  - `js/core/utils.js` — UI & DOM helpers, formatters (e.g., `formatPrice` returns prices with `ج.م`).
  - `js/core/toast.js` — toast notifications (singleton instance exported as default).

- **Data & UI patterns**:
  - Uses native ES module imports/exports everywhere. Keep relative import paths (e.g., `import state from '../core/state.js'`).
  - Global/shared state is a mutable singleton in `js/core/state.js` — prefer using provided helpers (`updateState`) to change nested props.
  - UI discovery via `data-` attributes: `data-node-id` (simulator nodes), `data-scroll` (smooth scroll targets), `data-cycle` (billing cycle buttons).
  - RTL / Arabic-first: `index.html` sets `lang="ar" dir="rtl"`. Text, formatting and `formatDate`/`formatPrice` use Arabic/Egyptian conventions.

- **Runtime / dev notes**:
  - Because files are ES modules, serve the folder over HTTP when testing. Example quick servers:
    - `npx http-server . -c-1` or
    - `python -m http.server 8000`
  - Open the site at `http://localhost:8080` (or `:8000`) rather than using `file://` to avoid CORS/module issues.
  - Look for these console messages as sanity checks: `VPS Egypt Website Initialized` and `App initialized successfully!` (from `js/app.js`).

- **Where to change logic vs UI**:
  - Change pricing/business rules in `js/services/pricing.js` or `js/core/state.js` (`state.pricing`).
  - Change UI behaviors (simulator, events) in `js/pages/home.js` and helpers in `js/core/utils.js`.
  - Toast UX is centralized in `js/core/toast.js` — reuse `toast.success(...)`, `toast.info(...)`, etc.

- **Testing / debugging tips**:
  - Use browser DevTools console for runtime logs and to inspect `window.homePage`, `window.showToast`, and `state` (imported from `js/core/state.js`).
  - To reproduce pricing computations quickly, run `state.calculatePrice()` in the console (state defaults in `js/core/state.js`).

- **Conventions & expectations for PRs**:
  - Keep changes minimal and follow the existing plain-ESM structure (avoid introducing a bundler without discussion).
  - Preserve RTL layout and Arabic strings unless the change explicitly internationalizes the site.
  - Prefer adding small, isolated utility functions to `js/core/utils.js` and avoid duplicating helpers.

If anything above is unclear or you'd like me to expand an example (unit test for `pricing`, or a small refactor to convert `state` to an observable), tell me which area to iterate on.
