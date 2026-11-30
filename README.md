# Pairing practice starter

React, TypeScript, Vitest and React Testing Library. A blank entry point for the
interview, three worked examples to read, and three practice briefs to attempt.

## Start

```bash
npm install
npm test        # watches and re-runs tests on save
npm run dev     # opens the app in the browser
```

Other commands: `npm run test:once`, `npm run typecheck`, `npm run build`.

## What is here

| Path | What it is |
| --- | --- |
| `src/App.tsx` | Blank entry point with one passing test. Start the interview task here. |
| `src/examples/01-tariff-list` | Loading data, with loading, error and empty states |
| `src/examples/02-meter-reading-form` | A form with validation and accessible errors |
| `src/examples/03-tabs` | An accessible design system component with keyboard support |
| `practice/` | Three briefs to attempt against a timer. No solutions. |
| `TESTING.md` | One page testing cheat sheet |

## How the examples are built

Each one follows the same pattern, which is the one to copy in the interview:

1. Logic lives in a small plain function (`formatPence`, `validateReading`,
   `getNextTabIndex`). No React, so it takes seconds to test.
2. Small components each do one thing (`TariffCard`, `TextField`, `TabButton`).
3. One parent component puts them together and owns the state.
4. Tests sit next to the file they test and read like a user's actions.

## For the interview

- Editor AI completions off.
- `npm test` running in a terminal you can see.
- If they share a CodeSandbox instead, the same patterns apply. Check its
  `package.json` first to see whether it uses Vitest or Jest. `TESTING.md` lists
  the three names that differ.
