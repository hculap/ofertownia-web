// @vitest-environment node
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { RedirectSignal } from "@/test/next-mocks";
import { OFFERS, server } from "@/test/server";
import { createOffer, updateOffer } from "./actions";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

function offerForm(overrides: Record<string, string> = {}) {
  const data = new FormData();
  const fields = {
    title: " Magazynier ",
    description: "Praca na zmiany w magazynie.",
    city: "Poznań",
    category: "logistyka",
    salaryMin: "5 200",
    salaryMax: "",
    ...overrides,
  };
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

function problem(status: number, body: object) {
  return HttpResponse.json({ status, ...body }, { status, headers: { "Content-Type": "application/problem+json" } });
}

describe("createOffer", () => {
  it("saves a draft as the demo employer and goes back to the list", async () => {
    let sent: { employer: string | null; body: unknown } | undefined;
    server.use(
      http.post(`${OFFERS}/employer/offers`, async ({ request }) => {
        sent = { employer: request.headers.get("x-demo-employer-id"), body: await request.json() };
        return HttpResponse.json({ id: 1001, status: "draft" }, { status: 201 });
      }),
    );

    await expect(createOffer({ status: "idle" }, offerForm())).rejects.toEqual(new RedirectSignal("/"));
    expect(sent).toEqual({
      employer: "1",
      body: {
        title: "Magazynier",
        description: "Praca na zmiany w magazynie.",
        city: "Poznań",
        category: "logistyka",
        salaryMin: 5200,
        salaryMax: null,
      },
    });
  });

  it("asks for whole amounts before calling the service", async () => {
    const state = await createOffer({ status: "idle" }, offerForm({ salaryMax: "7000,50" }));

    expect(state.fieldErrors).toEqual({ salaryMax: ["Podaj kwotę w pełnych złotych."] });
  });

  it("returns validation errors from the service", async () => {
    server.use(
      http.post(`${OFFERS}/employer/offers`, () =>
        problem(400, { title: "Nieprawidłowe dane", errors: { title: ["Tytuł musi mieć od 5 do 120 znaków."] } }),
      ),
    );

    const state = await createOffer({ status: "idle" }, offerForm({ title: "Kas" }));

    expect(state).toMatchObject({
      status: "error",
      fieldErrors: { title: ["Tytuł musi mieć od 5 do 120 znaków."] },
      values: { title: "Kas" },
    });
  });
});

describe("updateOffer", () => {
  it("explains why an offer cannot be changed", async () => {
    server.use(
      http.put(`${OFFERS}/employer/offers/103`, () =>
        problem(409, { title: "Konflikt", detail: "Ogłoszenie w tym statusie nie może być zmieniane." }),
      ),
    );

    const state = await updateOffer(103, { status: "idle" }, offerForm());

    expect(state.message).toBe("Ogłoszenie w tym statusie nie może być zmieniane.");
  });

  it("returns to the offer after saving", async () => {
    server.use(http.put(`${OFFERS}/employer/offers/101`, () => HttpResponse.json({ id: 101 })));

    await expect(updateOffer(101, { status: "idle" }, offerForm())).rejects.toEqual(new RedirectSignal("/offers/101"));
  });
});
