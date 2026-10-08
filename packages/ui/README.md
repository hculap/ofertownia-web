# @ofertownia/ui

Wspólne komponenty interfejsu obu aplikacji: `Tile`, `Table`, `StatusBadge`, `Counter`, `SidePanel`,
`Button`, `Field`, `FormattedDate` oraz polskie etykiety słowników (`labels.ts`) i formatowanie dat
i kwot (`format.ts`).

Style komponentów są w `src/styles.css`, a wspólny układ stron (nagłówek, kontener, formularze,
komunikaty) w `src/layout.css`. Aplikacja importuje oba pliki raz, w głównym layoucie:

```tsx
import "@ofertownia/ui/styles.css";
import "@ofertownia/ui/layout.css";
```

Zasady:

- Komponenty mają być dostępne z klawiatury i dla czytników ekranu (etykiety pól, nagłówki tabel,
  fokus w panelach).
- Teksty w interfejsie po polsku.
- Testy obok komponentu (`*.test.tsx`), uruchamiane przez `pnpm --filter @ofertownia/ui test`.
