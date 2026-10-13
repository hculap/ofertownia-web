/** Wywołania route handlerów aplikacji z komponentów klienckich. */

const DEFAULT_MESSAGE = "Nie udało się wykonać operacji. Spróbuj ponownie.";

async function problemMessage(response: Response): Promise<string> {
  try {
    const problem = (await response.json()) as { detail?: string; title?: string };
    return problem.detail ?? problem.title ?? DEFAULT_MESSAGE;
  } catch {
    return DEFAULT_MESSAGE;
  }
}

/** Wysyła żądanie do route handlera. Zwraca komunikat błędu do pokazania albo `null`, gdy się udało. */
export async function callRoute(url: string, method: "POST" | "PUT", body?: unknown): Promise<string | null> {
  try {
    const response = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return response.ok ? null : await problemMessage(response);
  } catch {
    return "Brak połączenia z serwerem. Spróbuj ponownie.";
  }
}
