# MoodBook

Book recommendations for every feeling — the book edition of MoodBite, built with
React + Vite + Tailwind, powered by the free [Open Library](https://openlibrary.org/) API.

## How it works

1. Pick a mood from the grid (or type a custom one) — no account or API key needed.
2. Each preset mood maps to an Open Library subject (e.g. *Cozy* → `fantasy`, *Sad* → `poetry`,
   *Energetic* → `thriller`).
3. A custom mood falls back to Open Library's full-text search, ranked by rating.
4. Results render as a shelf of covers linking straight back to their Open Library page.

## Getting started

```bash
npm install
npm run dev
```

## Stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Open Library Subjects & Search API for book data

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware
lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)
for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io)
in your project.
