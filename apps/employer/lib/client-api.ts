/** Wywołania route handlerów aplikacji z komponentów klienckich. */

const DEFAULT_MESSAGE = "Nie udało się wykonać operacji. Spróbuj ponownie.";

/** Wynik wywołania: dane z odpowiedzi (`null`, gdy odpowiedź jest pusta) albo komunikat błędu do pokazania. */
export type RouteResult<T> = { ok: true; data: T | null } | { ok: false; message: string };

/** Komunikat z problem details: `detail`, a dla błędu walidacji pierwszy komunikat przy polu. */
async function problemMessage(response: Response): Promise<string> {
  try {
    const problem = (await response.json()) as { detail?: string; title?: string; errors?: Record<string, unknown> };
    const fieldMessage = Object.values(problem.errors ?? {}).flat()[0];
    return problem.detail ?? (typeof fieldMessage === "string" ? fieldMessage : undefined) ?? problem.title ?? DEFAULT_MESSAGE;
  } catch {
    return DEFAULT_MESSAGE;
  }
}

async function readData<T>(response: Response): Promise<T | null> {
  if (response.status === 204) return null;
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/** Wysyła żądanie do route handlera aplikacji. */
export async function callRoute<T = unknown>(url: string, method: "POST" | "PUT", body?: unknown): Promise<RouteResult<T>> {
  try {
    const response = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return response.ok ? { ok: true, data: await readData<T>(response) } : { ok: false, message: await problemMessage(response) };
  } catch {
    return { ok: false, message: "Brak połączenia z serwerem. Spróbuj ponownie." };
  }
}
