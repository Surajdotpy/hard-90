# AGENTS.md

## Project notes

- Package manager: **pnpm** (do not use npm or yarn).
  - Lint: `pnpm lint`
  - Build: `pnpm build`
  - Dev: `pnpm dev`
  - Preview: `pnpm preview`

## Day 1 — `react/day1/basic`

React 19 + Vite 8 + Tailwind CSS v4 project.

- Tailwind v4 is configured via `@tailwindcss/vite` (no `tailwind.config.js`).
- Global styles and custom keyframe animations live in `src/index.css`.
- Custom fonts (Inter, Space Grotesk) are loaded in `index.html`.
- ESLint uses `eslint-plugin-react-hooks` with the purity rule enabled — do not
  call impure functions like `Math.random()` during render. Move them into a
  `useState` lazy initializer instead.
- The automatic JSX runtime is in use; do not import `React` unless a named
  export is actually used.
