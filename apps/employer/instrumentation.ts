/**
 * Tryb mocków panelu (`pnpm --filter @ofertownia/employer dev:mocks`): przy `API_MOCKS=1` serwer
 * Next.js odpowiada danymi przykładowymi z `@ofertownia/api-client/mocks` zamiast wołać usługi.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.API_MOCKS === "1") {
    const { startMockServer } = await import("@ofertownia/api-client/mocks/node");
    startMockServer();
    console.info("Tryb mocków: panel używa danych przykładowych zamiast usług ogłoszeń i aplikacji.");
  }
}
