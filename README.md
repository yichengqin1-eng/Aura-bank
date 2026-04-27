# Aura Bank

Aura Bank is a Vue 3 + Vite private banking dashboard demo with asset overview, transfers, investment recommendations, Firebase-backed transaction data, and an AI wealth assistant.

## Stack

- Vue 3
- Vue Router
- Vite
- Firebase Firestore
- Chart.js

## Local development

1. Install dependencies:

```bash
npm install
```

2. Create a local env file from the example:

```bash
Copy-Item .env.example .env
```

3. Set `VITE_DEEPSEEK_API_KEY` in `.env`.

4. Start the dev server:

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Notes

- `node_modules` and `dist` are ignored in Git.
- The AI key is no longer stored in source code.
- Firebase client config is public by design, but Firestore access still depends on your Firebase security rules.
