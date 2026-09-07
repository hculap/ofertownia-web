# @ofertownia/config

Wspólna konfiguracja narzędzi dla całego repozytorium.

- `tsconfig/base.json`: ustawienia TypeScriptu (tryb `strict`).
- `tsconfig/library.json`: pakiety z `packages/` (React, Vitest).
- `tsconfig/nextjs.json`: aplikacje Next.js z `apps/`.
- `eslint/base`, `eslint/react`, `eslint/next`: konfiguracje ESLint (flat config) dla pakietów TypeScript, pakietów z komponentami i aplikacji Next.js.
