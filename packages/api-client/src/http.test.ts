import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { createHttpClient, setServiceFetch } from "./http";
import { ApiError } from "./problem";

const server = setupServer();

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const client = createHttpClient({ baseUrl: "http://service.test/", headers: { "X-Demo-Candidate-Id": "2001" } });

describe("createHttpClient", () => {
  it("sends JSON with the configured headers", async () => {
    let received: { headers: Headers; body: unknown } | undefined;
    server.use(
      http.put("http://service.test/candidate/consents", async ({ request }) => {
        received = { headers: request.headers, body: await request.json() };
        return HttpResponse.json({ items: [] });
      }),
    );

    await client.put("/candidate/consents", { type: "future_recruitment", granted: true });

    expect(received?.headers.get("x-demo-candidate-id")).toBe("2001");
    expect(received?.headers.get("content-type")).toBe("application/json");
    expect(received?.body).toEqual({ type: "future_recruitment", granted: true });
  });

  it("skips empty query values", async () => {
    let url: URL | undefined;
    server.use(
      http.get("http://service.test/offers", ({ request }) => {
        url = new URL(request.url);
        return HttpResponse.json({ items: [] });
      }),
    );

    await client.get("/offers", { q: "tester", city: "", category: undefined });

    expect(url?.search).toBe("?q=tester");
  });

  it("returns nothing for 204", async () => {
    server.use(http.post("http://service.test/offers/101/views", () => new HttpResponse(null, { status: 204 })));

    await expect(client.post("/offers/101/views", { source: "list" })).resolves.toBeUndefined();
  });

  it("throws ApiError with problem details", async () => {
    server.use(
      http.put("http://service.test/candidate/profile", () =>
        HttpResponse.json(
          { title: "Nieprawidłowe dane", status: 400, errors: { phone: ["Nieprawidłowy numer telefonu"] } },
          { status: 400, headers: { "Content-Type": "application/problem+json" } },
        ),
      ),
    );

    const error = await client.put("/candidate/profile", {}).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 400, method: "PUT", path: "/candidate/profile" });
    expect((error as ApiError).fieldErrors).toEqual({ phone: ["Nieprawidłowy numer telefonu"] });
  });

  it("throws ApiError without problem details for non-JSON errors", async () => {
    server.use(http.get("http://service.test/health", () => new HttpResponse("Bad gateway", { status: 502 })));

    await expect(client.get("/health")).rejects.toMatchObject({ status: 502, problem: null });
  });

  it("uses the fetch registered for services, unless one is passed explicitly", async () => {
    const registered = vi.fn(async () => Response.json({ from: "registered" }));
    const explicit = vi.fn(async () => Response.json({ from: "explicit" }));
    setServiceFetch(registered);
    try {
      await expect(client.get("/anything")).resolves.toEqual({ from: "registered" });
      await expect(createHttpClient({ baseUrl: "http://service.test", fetch: explicit }).get("/anything")).resolves.toEqual({
        from: "explicit",
      });
    } finally {
      setServiceFetch(undefined);
    }
    expect(registered).toHaveBeenCalledOnce();
  });
});
