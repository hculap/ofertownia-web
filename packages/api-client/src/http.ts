import { ApiError, readProblem } from "./problem";

export type QueryValue = string | number | boolean | null | undefined;
export type Query = Record<string, QueryValue>;

export interface ClientOptions {
  baseUrl: string;
  /** Nagłówki dołączane do każdego żądania, np. nagłówki użytkownika demo. */
  headers?: Record<string, string>;
  fetch?: typeof fetch;
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 5_000;

/**
 * Funkcja `fetch` dla wszystkich klientów, zapisana w `globalThis`. Używa jej tryb mocków: serwer MSW
 * startuje w `instrumentation.ts`, który Next.js buduje jako osobny moduł, a `next dev` po przeładowaniu
 * kodu przywraca swój `globalThis.fetch`. Symbol z `Symbol.for` jest wspólny dla wszystkich modułów procesu.
 */
const SERVICE_FETCH = Symbol.for("ofertownia.api-client.fetch");

type GlobalWithServiceFetch = typeof globalThis & { [SERVICE_FETCH]?: typeof fetch };

/** Ustawia `fetch` używany przez klientów usług; `undefined` przywraca `globalThis.fetch`. */
export function setServiceFetch(fetchFn: typeof fetch | undefined): void {
  (globalThis as GlobalWithServiceFetch)[SERVICE_FETCH] = fetchFn;
}

function serviceFetch(): typeof fetch {
  return (globalThis as GlobalWithServiceFetch)[SERVICE_FETCH] ?? globalThis.fetch;
}

function toQueryString(query: Query | undefined): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === "") continue;
    params.append(key, String(value));
  }
  const search = params.toString();
  return search ? `?${search}` : "";
}

/** Minimalny klient JSON: nagłówki demo, limit czasu, błędy jako `ApiError` z problem details. */
export function createHttpClient({ baseUrl, headers = {}, fetch: fetchFn, timeoutMs = DEFAULT_TIMEOUT_MS }: ClientOptions) {
  const base = baseUrl.replace(/\/+$/, "");

  async function request<T>(method: string, path: string, query?: Query, body?: unknown): Promise<T> {
    const doFetch = fetchFn ?? serviceFetch();
    const response = await doFetch(`${base}${path}${toQueryString(query)}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      throw new ApiError(method, path, response.status, await readProblem(response));
    }
    if (response.status === 204) {
      return undefined as T;
    }
    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }

  return {
    get: <T>(path: string, query?: Query) => request<T>("GET", path, query),
    post: <T = void>(path: string, body?: unknown) => request<T>("POST", path, undefined, body),
    put: <T>(path: string, body: unknown) => request<T>("PUT", path, undefined, body),
  };
}

export type HttpClient = ReturnType<typeof createHttpClient>;
