# Advent-of-Code-2026

A React and Vite starter for Advent of Code 2026, using TypeScript and TSX.

## Getting started

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, then select **Day 1** or go directly to `/day/1`. The Day 1 page is in `src/pages/Day1.tsx`.

Run `npm run typecheck` to check types. `npm run build` also checks types and generates a production build in `dist/`. Run `npm run preview` to serve that build locally.

## Linting, formatting, and tests

- `npm run lint` checks the code with Oxlint.
- `npm run format` formats the project with Oxfmt.
- `npm run format:check` checks formatting without editing files.
- `npm test` runs Vitest once and succeeds if there are no tests yet.

`npm install` sets up Husky. Before each commit, Husky runs `npm run lint`, `npm run format:check`, and `npm test`. A failing check blocks the commit.
