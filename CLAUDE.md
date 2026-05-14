# Bot-Workflow für dieses Projekt

## TDD ist Pflicht (ab Schwellwert)

Vor jedem Feature/Fix:
1. Roten Test schreiben (`tests/unit/` oder `tests/e2e/`)
2. Bestätigen rot
3. Implementieren bis grün
4. `bun run lint && bun run typecheck && bun run test` — alle grün
5. Erst dann `git push` (Vercel deployt automatisch)

Schwellwert: TDD-Pflicht ab >=2 Routes / persistent State / API-Endpoint. Pure Demo-Pages: optional.

## Stack-Defaults

- Components: shadcn/ui (`bunx --bun shadcn@latest add <name>`)
- Forms: react-hook-form + zod
- DB: Supabase (siehe `.env.example`)
- Auth: Supabase Auth
- API-Calls: Server Actions (App Router) bevorzugt vor REST
- State: useState/useReducer; Zustand wenn cross-component nötig

## Was NICHT machen

- Keine `Bun.serve()` / `Bun.file()` in API-Routes (Vercel-Runtime ist Node.js, nicht Bun!)
- Keine ESLint einführen (Biome ist gewollt)
- Kein npm/pnpm — Bun ist der Standard
- Kein Inline-Style — Tailwind oder shadcn nutzen
