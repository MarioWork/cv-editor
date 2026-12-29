# CV Editor

A React editor for a one-page CV: side panel on the left, live A4 preview on the right, one-click PDF export. How it
works and the folder tree are in `README.md`; this file holds the rules for working on it.

## Commands

Needs **Node 26 LTS** (pinned in `.node-version`) and **Yarn 1**.

```
yarn dev                                  # http://localhost:5173
yarn lint && yarn build && yarn test      # the definition of green
yarn format                               # Prettier
```

TypeScript stays on `~6.0`: typescript-eslint does not support 7 yet. `eslint-plugin-react` does not officially support
ESLint 10, so `eslint.config.mjs` wraps it with `@eslint/compat`; the peer warning on install is expected.

## Structure and coding standards

- **Where things go:** start in the page (`src/pages/CvEditor/`); generic, reusable pieces go to `src/common/`. Cross areas with the aliases (`@components`, `@utils`, `@app-types`, ...); relative imports inside a feature.
- **Components:** `function X({ ... }: Props)` with a local `type Props`, `export default X` last. A folder with an `index.ts` barrel in `common/components` or when it owns children; otherwise a flat file in `components/`. Under 120 lines.
- **Hooks and utils:** named exports, `useX.ts` and `<topic>Utils.ts`; utils have explicit return types. No `useMemo` / `useCallback`: the React Compiler memoizes.
- **Names:** booleans `is` / `has` / `can`, callback props `onX`, constants `UPPER_SNAKE` next to their use, no abbreviations (`event`, `index`). Fields saved in `cv.json` keep their names.
- **Types:** `type` everywhere, `interface` for the stored models (`src/types/models`). No enums: an `as const` object plus a type of the same name, ending in `Util`. A type-only file ends in `.type.ts`.
- **JSX:** `condition ? <X /> : null`, not `&&`. Icons `aria-hidden="true"`; icon-only buttons get a specific `aria-label`.
- **Async and errors:** no `.then()`; `void` for fire-and-forget. Writes return `{ success, data | error }` instead of throwing. Errors show inline (`role="alert"`), never `alert()`.
- **Comments:** `//` sentences that say why. No JSDoc.
- **Tests:** beside the file, `it('does something')` without "should", no snapshots. `.test.ts` runs on Node, `.test.tsx` on jsdom.

## Rules

- `data/cv.json` in this repository is a made-up person. Never commit a real CV, photo or screenshot of one.
- Heading letter-spacing stays at or under 0.08em: wider tracking breaks text extraction from the PDF.
- After a visual change, download the PDF and check it: one A4 page, text that extracts cleanly, working links.
- The dev server polls for file changes because Windows sometimes misses quick writes. Restart it after changing
  `vite.config.ts` or `server/`.
