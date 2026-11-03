import { setupServer } from "msw/node";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { DailyViews, OfferStats, OfferStatsList } from "../types";
import { createMockHandlers } from "./index";
import { createMockStore } from "./store";

const urls = { offers: "http://offers.mock", applications: "http://applications.mock" };
const now = new Date("2026-12-03T12:00:00Z");
const server = setupServer();

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeEach(() => server.resetHandlers(...createMockHandlers(createMockStore(now), urls)));
afterAll(() => server.close());

async function get<T>(url: string, employer = "1", user = "11"): Promise<{ status: number; body: T }> {
  const response = await fetch(url, { headers: { "X-Demo-Employer-Id": employer, "X-Demo-User-Id": user } });
  return { status: response.status, body: (await response.json()) as T };
}

describe("statistics mocks", () => {
  it("summarizes only offers of the employer that have applications", async () => {
    const { body } = await get<OfferStatsList>(`${urls.applications}/employer/stats/offers`);

    expect(body.items).toEqual([
      { offerId: 101, candidates: 59, toReview: 12 },
      { offerId: 103, candidates: 15, toReview: 3 },
      { offerId: 104, candidates: 8, toReview: 1 },
      { offerId: 105, candidates: 20, toReview: 4 },
      { offerId: 107, candidates: 16, toReview: 1 },
    ]);
  });

  it("returns the numbers of one offer exactly as in the control data", async () => {
    const { body } = await get<OfferStats>(`${urls.applications}/employer/offers/101/stats`);

    expect(body).toEqual({
      offerId: 101,
      applications: 60,
      candidates: 59,
      toReview: 12,
      formViews: { total: 300, bySource: { list: 140, search: 100, direct: 60 } },
      applicationsBySource: { list: 25, search: 20, direct: 15 },
    });
  });

  it("hides other employers' offers and requires demo headers", async () => {
    expect((await get(`${urls.applications}/employer/offers/108/stats`)).status).toBe(404);
    expect((await fetch(`${urls.applications}/employer/stats/offers`)).status).toBe(401);
  });
});

describe("daily views mock", () => {
  it("lists every day from publication to today, zeros included", async () => {
    const { body } = await get<DailyViews>(`${urls.offers}/employer/offers/101/views/daily`);

    expect(body.from).toBe("2026-11-15");
    expect(body.to).toBe("2026-12-03");
    expect(body.days).toHaveLength(19);
    expect(body.days[0]).toEqual({ date: "2026-11-15", views: 248 });
    expect(body.days.find((day) => day.date === "2026-11-21")).toEqual({ date: "2026-11-21", views: 0 });
    expect(body.days.at(-1)).toEqual({ date: "2026-12-03", views: 0 });
    expect(body.days.reduce((sum, day) => sum + day.views, 0)).toBe(2500);
  });

  it("limits the range to the given dates", async () => {
    const { body } = await get<DailyViews>(`${urls.offers}/employer/offers/101/views/daily?from=2026-11-30&to=2026-12-02`);

    expect(body.days).toEqual([
      { date: "2026-11-30", views: 164 },
      { date: "2026-12-01", views: 99 },
      { date: "2026-12-02", views: 93 },
    ]);
  });

  it("returns an empty range for a draft", async () => {
    const { body } = await get<DailyViews>(`${urls.offers}/employer/offers/106/views/daily`);

    expect(body).toEqual({ offerId: 106, from: null, to: null, days: [] });
  });

  it.each([
    ["from after to", "from=2026-12-02&to=2026-11-30"],
    ["more than 366 days", "from=2025-01-01&to=2026-12-01"],
    ["invalid date", "from=2026-02-30"],
  ])("rejects %s", async (_case, query) => {
    const { status } = await get(`${urls.offers}/employer/offers/101/views/daily?${query}`);

    expect(status).toBe(400);
  });

  it("hides other employers' offers", async () => {
    expect((await get(`${urls.offers}/employer/offers/101/views/daily`, "2", "21")).status).toBe(404);
  });
});
