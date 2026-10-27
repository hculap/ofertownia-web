import { setupServer } from "msw/node";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createApplicationsClient } from "../applications";
import { createOffersClient } from "../offers";
import { isApiError } from "../problem";
import { createEmployerHandlers } from "./employer-handlers";
import { createMockStore, type MockStore } from "./store";

const urls = { offers: "http://offers.mock", applications: "http://applications.mock" };
const now = new Date("2026-12-03T12:00:00Z");
let store: MockStore = createMockStore(now);
const server = setupServer();

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeEach(() => {
  store = createMockStore(now);
  server.resetHandlers(...createEmployerHandlers(store, urls));
});
afterAll(() => server.close());

function clients(employer = "1", user = "11") {
  const headers = { "X-Demo-Employer-Id": employer, "X-Demo-User-Id": user };
  return {
    offers: createOffersClient({ baseUrl: urls.offers, headers }),
    applications: createApplicationsClient({ baseUrl: urls.applications, headers }),
  };
}

async function errorStatus(promise: Promise<unknown>) {
  try {
    await promise;
  } catch (error) {
    if (isApiError(error)) return error.status;
    throw error;
  }
  throw new Error("Oczekiwano błędu usługi");
}

describe("employer mocks: offers", () => {
  it("lists offers of the header employer, newest publication first", async () => {
    const { items } = await clients().offers.listEmployerOffers();

    expect(items.map((offer) => offer.id)).toEqual([106, 107, 102, 101, 103, 105, 104]);
    expect(items[0]).toMatchObject({ id: 106, status: "draft", publishedAt: null });
    expect(items.find((offer) => offer.id === 101)).toMatchObject({
      title: "Programista .NET",
      status: "published",
      publishedAt: "2026-11-15T10:15:00.000Z",
      expiresAt: "2026-12-15T10:15:00.000Z",
    });
    expect(items[0]).not.toHaveProperty("description");
  });

  it("filters by status and keeps other employers' offers out", async () => {
    const { items } = await clients().offers.listEmployerOffers("expired");
    expect(items.map((offer) => offer.id)).toEqual([103, 104]);

    const other = await clients("2", "21").offers.listEmployerOffers();
    expect(other.items.map((offer) => offer.id)).toEqual([108]);
    expect(await errorStatus(clients("2", "21").offers.getEmployerOffer(101))).toBe(404);
  });

  it("answers 401 without demo headers", async () => {
    const anonymous = createOffersClient({ baseUrl: urls.offers });

    expect(await errorStatus(anonymous.listEmployerOffers())).toBe(401);
  });

  it("returns the company and person from the headers", async () => {
    await expect(clients("1", "12").offers.getEmployerProfile()).resolves.toEqual({
      employerId: 1,
      employerName: "Kotwica Software",
      userId: 12,
      userDisplayName: "Użytkownik 12",
    });
    expect(await errorStatus(clients("1", "21").offers.getEmployerProfile())).toBe(404);
  });

  it("creates a draft, publishes it for 30 days and archives it", async () => {
    const { offers } = clients();
    const created = await offers.createOffer({
      title: "Magazynier",
      description: "Praca na zmiany.",
      city: "Poznań",
      category: "logistyka",
      salaryMin: 5200,
      salaryMax: null,
    });
    expect(created).toMatchObject({ id: 1001, status: "draft" });

    const published = await offers.publishOffer(created.id);
    expect(published.status).toBe("published");
    expect(Date.parse(published.expiresAt!) - Date.parse(published.publishedAt!)).toBe(30 * 24 * 60 * 60 * 1000);
    expect(await errorStatus(offers.publishOffer(created.id))).toBe(409);

    await expect(offers.archiveOffer(created.id)).resolves.toMatchObject({ status: "archived" });
  });

  it("validates offers like the service", async () => {
    try {
      await clients().offers.createOffer({ title: "Kas", description: "", city: "Gdańsk", category: "it", salaryMin: 5000, salaryMax: 4000 });
      expect.unreachable();
    } catch (error) {
      expect(isApiError(error, 400) && error.fieldErrors).toEqual({
        title: ["Tytuł musi mieć od 5 do 120 znaków."],
        description: ["Opis musi mieć od 1 do 5000 znaków."],
        salaryMax: ["Kwota „do” nie może być mniejsza niż kwota „od”."],
      });
    }
  });

  it("does not edit or archive offers in the wrong status", async () => {
    const { offers } = clients();
    const input = { title: "Tester oprogramowania", description: "Opis", city: "Gdańsk", category: "it" as const };

    expect(await errorStatus(offers.updateOffer(103, input))).toBe(409);
    expect(await errorStatus(offers.archiveOffer(106))).toBe(409);
  });

  it("lists demo employers with their people", async () => {
    const { items } = await clients().offers.listEmployers();

    expect(items).toEqual([
      { id: 1, name: "Kotwica Software", users: [{ id: 11, displayName: "Użytkownik 11" }, { id: 12, displayName: "Użytkownik 12" }] },
      { id: 2, name: "Szybki Kurier Północ", users: [{ id: 21, displayName: "Użytkownik 21" }, { id: 22, displayName: "Użytkownik 22" }] },
    ]);
  });
});

describe("employer mocks: applications", () => {
  it("lists applications of an offer newest first with candidate labels", async () => {
    const { items } = await clients().applications.listOfferApplications(101);

    expect(items).toHaveLength(60);
    const dates = items.map((application) => application.submittedAt);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const { candidate } of items) {
      expect(candidate.displayName).toMatch(/^Kandydat (\d{4}|zanonimizowany)$/);
    }
  });

  it("filters applications by stage", async () => {
    const { items } = await clients().applications.listOfferApplications(101, "rejected");

    expect(items.length).toBeGreaterThan(0);
    expect(items.every((application) => application.stage === "rejected")).toBe(true);
  });

  it("hides other employers' applications", async () => {
    const { applications } = clients("2", "21");

    expect(await errorStatus(applications.listOfferApplications(101))).toBe(404);
    expect(await errorStatus(applications.getApplication(30001))).toBe(404);
  });

  it("records the stage change with the person from the headers", async () => {
    const { applications } = clients("1", "12");
    const before = await applications.getApplication(30001);
    const next = before.stage === "interview" ? "offer" : "interview";

    await expect(applications.changeApplicationStage(30001, next)).resolves.toEqual({ id: 30001, stage: next, changed: true });
    await expect(applications.changeApplicationStage(30001, next)).resolves.toEqual({ id: 30001, stage: next, changed: false });

    const after = await applications.getApplication(30001);
    expect(after.stageHistory).toHaveLength(before.stageHistory.length + 1);
    expect(after.stageHistory.at(-1)).toMatchObject({ fromStage: before.stage, toStage: next, changedByUserId: 12 });
  });

  it("marks an application as viewed and saves the rating", async () => {
    const { applications } = clients();
    const unopened = store.applications.find((application) => application.employerId === 1 && application.viewedAt === null)!;

    await applications.markApplicationViewed(unopened.id);
    await applications.rateApplication(unopened.id, 5);

    const details = await applications.getApplication(unopened.id);
    expect(details.viewedAt).not.toBeNull();
    expect(details.rating).toBe(5);
    expect(await errorStatus(applications.rateApplication(unopened.id, 6))).toBe(400);
  });
});
