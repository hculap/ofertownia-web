import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "@/test/server";
import { callRoute } from "./client-api";

const PROBLEM = { "Content-Type": "application/problem+json" };

describe("callRoute", () => {
  it("returns the response data", async () => {
    server.use(http.put("*/api/applications/30001/stage", () => HttpResponse.json({ id: 30001, stage: "offer", changed: false })));

    await expect(callRoute("/api/applications/30001/stage", "PUT", { stage: "offer" })).resolves.toEqual({
      ok: true,
      data: { id: 30001, stage: "offer", changed: false },
    });
  });

  it("returns no data for an empty answer", async () => {
    server.use(http.post("*/api/applications/30001/viewed", () => new HttpResponse(null, { status: 204 })));

    await expect(callRoute("/api/applications/30001/viewed", "POST")).resolves.toEqual({ ok: true, data: null });
  });

  it("shows the explanation from the problem details", async () => {
    server.use(
      http.post("*/api/offers/106/archive", () =>
        HttpResponse.json({ title: "Konflikt", status: 409, detail: "Szkicu nie można zarchiwizować." }, { status: 409, headers: PROBLEM }),
      ),
    );

    await expect(callRoute("/api/offers/106/archive", "POST")).resolves.toEqual({ ok: false, message: "Szkicu nie można zarchiwizować." });
  });

  it("shows the first field message of a validation problem", async () => {
    server.use(
      http.put("*/api/applications/30001/rating", () =>
        HttpResponse.json(
          {
            type: "https://tools.ietf.org/html/rfc9110#section-15.5.1",
            title: "Nieprawidłowe dane",
            status: 400,
            errors: { rating: ["Ocena musi być liczbą od 1 do 5."] },
          },
          { status: 400, headers: PROBLEM },
        ),
      ),
    );

    await expect(callRoute("/api/applications/30001/rating", "PUT", { rating: 9 })).resolves.toEqual({
      ok: false,
      message: "Ocena musi być liczbą od 1 do 5.",
    });
  });

  it("falls back to the title and then to a general message", async () => {
    server.use(
      http.post("*/api/offers/1/publish", () => HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: 404, headers: PROBLEM })),
      http.post("*/api/offers/2/publish", () => new HttpResponse("Bad Gateway", { status: 502 })),
    );

    await expect(callRoute("/api/offers/1/publish", "POST")).resolves.toEqual({ ok: false, message: "Nie znaleziono" });
    await expect(callRoute("/api/offers/2/publish", "POST")).resolves.toEqual({
      ok: false,
      message: "Nie udało się wykonać operacji. Spróbuj ponownie.",
    });
  });

  it("reports a missing connection", async () => {
    server.use(http.post("*/api/offers/3/publish", () => HttpResponse.error()));

    await expect(callRoute("/api/offers/3/publish", "POST")).resolves.toEqual({
      ok: false,
      message: "Brak połączenia z serwerem. Spróbuj ponownie.",
    });
  });
});
