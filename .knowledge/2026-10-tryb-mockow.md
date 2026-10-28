# Tryb mocków w panelu pracodawcy

Ustalenia z końca października 2026.

- Panel ma działać bez usług, żeby dało się pracować nad interfejsem bez uruchamiania całej platformy.
  Służy do tego `pnpm --filter @ofertownia/employer dev:mocks` (`API_MOCKS=1`).
- Mocki to handlery MSW w `packages/api-client/src/mocks/`. Odpowiadają jak usługi: te same adresy,
  nagłówki demo, kody błędów i problem details. Strony nie wiedzą, czy rozmawiają z mockiem.
- Serwer MSW startuje w `instrumentation.ts`. Next.js buduje ten plik jako osobny moduł, a `next dev`
  po przeładowaniu kodu przywraca swój `globalThis.fetch`, więc przechwycenie znikało po pierwszej zmianie
  w kodzie. Dlatego `startMockServer()` zapisuje `fetch` z MSW przez `setServiceFetch()` pod symbolem
  w `globalThis`, a klienci z `@ofertownia/api-client` biorą go stamtąd.
- Dane mocków to wycinek danych przykładowych platformy, z etykietami zamiast imion i nazwisk.
