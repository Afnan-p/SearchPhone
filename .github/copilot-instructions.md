<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Project overview & quick orientation

This is a small React + Vite single-page app. Key entrypoints:
- `src/main.jsx` — mounts the app and wraps it with `BrowserRouter`.
- `src/App.jsx` — top-level routes (`react-router-dom`) and main layout.
- `src/Search.jsx` — primary feature: client-side searchable list that fetches product data from `https://fakestoreapi.com`.

Build & dev commands (from `package.json`):
- `npm run dev` — start Vite dev server (HMR)
- `npm run build` — production build via `vite build`
- `npm run preview` — preview production build
- `npm run lint` — runs `eslint .`

# Important patterns and conventions (project-specific)
- File extension: components use `.jsx` (no TypeScript source files are present).
- Routing: routes are declared in `src/App.jsx` using `<Routes>` / `<Route>`; to add a page, create `src/YourPage.jsx` and add a `<Route path="/your" element={<YourPage/>} />` in `App.jsx`.
- Global wrappers: `BrowserRouter` is applied in `src/main.jsx`; do not re-wrap routers in child components.
- Styling: Tailwind classes are used in components (see `src/Search.jsx`); global styles live in `src/index.css` and component-level overrides in `src/App.css`.
- Static assets: import local images from `src/assets/` (e.g. `import reactLogo from './assets/react.svg'`) or reference root assets like `/vite.svg`.

# External integrations to be aware of
- `src/Search.jsx` fetches data from `https://fakestoreapi.com/products?limit=10` on mount. Any change to data shape must be reflected in the component's `filtered` logic and UI mapping.

# ESLint & dev tooling notes
- Project uses Vite with `@vitejs/plugin-react` for Fast Refresh (`vite.config.js`).
- Run `npm run lint` to check code style; ESLint config is the repository default (see root `eslint.config.js`).

# How to make common changes (examples)
- Add a new page:
  1. Create `src/Foo.jsx` exporting a React component.
  2. Add route in `src/App.jsx`: `<Route path="/foo" element={<Foo/>} />`.

- Modify `Search` data source:
  - Update the fetch URL in `src/Search.jsx` and adapt the `filtered` mapping if the API shape changes.

- Update styling:
  - Tailwind utility classes are used inline in JSX. For global CSS, edit `src/index.css` or `src/App.css`.

# Safety & testing notes (discoverable)
- There are no test runners or test scripts in `package.json`; changes should be tested manually with `npm run dev`.
- The app relies on a public fake API (`fakestoreapi.com`) for demo data — network calls can be mocked during development by replacing the fetch with local JSON or a mock server.

# What the AI should avoid changing unless requested
- Do not convert the project to TypeScript or change `type: "module"` in `package.json` without explicit instruction.
- Avoid changing router setup in `src/main.jsx` (it is the canonical mounting point).

# If you need more context
- Look at `package.json`, `vite.config.js`, `src/main.jsx`, `src/App.jsx`, and `src/Search.jsx` for the most relevant patterns.
- Ask for missing information if you need CI config, test commands, or backend API contracts.

— End of file
