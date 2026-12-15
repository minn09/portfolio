# Proyecto

## Qué es
Portfolio personal (Astro + React) con contenido i18n es/en y secciones de servicios, casos y proceso.

## Stack y estructura
- Stack: Astro 6, React 19, Tailwind 4, TypeScript, ESLint, Prettier, bun 1.3.12.
- `src/components/`: layout y secciones en `.astro`.
- `src/data/`: contenido tipado (cases, services, process, projects, skills, experience).
- `src/i18n/`: catálogos `es.json` / `en.json` e `index.ts`.
- `src/pages/`: rutas raíz y `/en`.

## Comandos (declarados en package.json)
- Install: `bun install`
- Build: `bun run build` (astro build)
- Lint: `bun run lint` (eslint .)
- Typecheck: `bun run typecheck` (astro check)
- Format: `bunx prettier --check "**/*.{ts,tsx,astro}"`
- Test: no declarado (N/A)

Verificado en: 600dd49 (2026-11-23)
