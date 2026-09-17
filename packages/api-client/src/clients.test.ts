import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { createApplicationsClient } from "./applications";
import { createCandidatesClient } from "./candidates";
import { createOffersClient } from "./offers";

const server = setupServer();

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const employerHeaders = { "X-Demo-Employer-Id": "1", "X-Demo-User-Id": "11" };

describe("offers client", () => {
  it("passes list filters as query parameters", async () => {
    let search = "";
    server.use(
      http.get("http://offers.test/offers", ({ request }) => {
        search = new URL(request.url).search;
        return HttpResponse.json({ items: [] });
      }),
    );

    await createOffersClient({ baseUrl: "http://offers.test" }).listOffers({ q: "kurier", city: "Gdańsk" });

    expect(search).toBe("?q=kurier&city=Gda%C5%84sk");
  });

  it("calls employer endpoints with the demo employer headers", async () => {
    const seen: string[] = [];
    server.use(
      http.post("http://offers.test/employer/offers/106/publish", ({ request }) => {
        seen.push(`${request.headers.get("x-demo-employer-id")}:${request.headers.get("x-demo-user-id")}`);
        return HttpResponse.json({ id: 106, status: "published" });
      }),
    );

    const offer = await createOffersClient({ baseUrl: "http://offers.test", headers: employerHeaders }).publishOffer(106);

    expect(seen).toEqual(["1:11"]);
    expect(offer.status).toBe("published");
  });
});

describe("applications client", () => {
  it("filters applications of an offer by stage", async () => {
    let search = "";
    server.use(
      http.get("http://applications.test/employer/offers/101/applications", ({ request }) => {
        search = new URL(request.url).search;
        return HttpResponse.json({ offerId: 101, items: [] });
      }),
    );

    await createApplicationsClient({ baseUrl: "http://applications.test", headers: employerHeaders }).listOfferApplications(
      101,
      "interview",
    );

    expect(search).toBe("?stage=interview");
  });

  it("sends the new stage", async () => {
    let body: unknown;
    server.use(
      http.put("http://applications.test/employer/applications/30001/stage", async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ id: 30001, stage: "rejected", changed: true });
      }),
    );

    const result = await createApplicationsClient({
      baseUrl: "http://applications.test",
      headers: employerHeaders,
    }).changeApplicationStage(30001, "rejected");

    expect(body).toEqual({ stage: "rejected" });
    expect(result).toEqual({ id: 30001, stage: "rejected", changed: true });
  });
});

describe("candidates client", () => {
  it("reads consents of the demo candidate", async () => {
    server.use(
      http.get("http://candidates.test/candidate/consents", ({ request }) =>
        HttpResponse.json({
          items: [
            { type: "current_recruitment", granted: request.headers.get("x-demo-candidate-id") === "2001", changedAt: null },
            { type: "future_recruitment", granted: false, changedAt: null },
          ],
        }),
      ),
    );

    const consents = await createCandidatesClient({
      baseUrl: "http://candidates.test",
      headers: { "X-Demo-Candidate-Id": "2001" },
    }).getConsents();

    expect(consents.items[0]).toEqual({ type: "current_recruitment", granted: true, changedAt: null });
  });
});
