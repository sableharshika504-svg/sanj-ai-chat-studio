# SANJ AI — Frontend prototype

A zero-cost, frontend-only prototype of a public AI chat workspace.

## Prototype scope
- One chat workspace: sidebar (brand, New chat, labeled sample entries), welcome screen, suggestion cards, composer, model picker.
- **No AI is connected.** Every reply is a transparent placeholder that says so.
- No paid APIs, API keys, billing, database or accounts.
- Messages live only in page memory; reloading or closing the tab clears them. Nothing is sent to an AI provider.

## Local setup
```bash
bun install
bun run dev      # open http://localhost:8080
bunx vitest run  # run tests
```

## Where to edit (beginner guide)
- `src/lib/demo-chat.ts` — model names, suggestion cards, sample entries, demo reply text.
- `src/routes/index.tsx` — the page layout and chat behaviour.
- `src/components/chat/` — sidebar, composer, message list, model picker, theme toggle.
- `src/styles.css` — colours and fonts (light and dark).

## Next milestones
1. **Connect one model through a secure server-side API route.** Keys stay on the server, never in the browser. Replace `createDemoReply` with a call to that route.
2. **Add more providers through a common adapter interface** (e.g. `sendMessage(model, messages) → reply`), so the model picker maps each option to an adapter.
3. **Consider accounts and saved history only after privacy and security design** (data retention, consent, deletion, abuse protection).
