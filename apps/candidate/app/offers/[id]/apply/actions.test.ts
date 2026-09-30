// @vitest-environment node
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { demoCookie, RedirectSignal } from "@/test/next-mocks";
import { APPLICATIONS, CANDIDATES, server } from "@/test/server";
import { submitApplication } from "./actions";
import { initialApplicationFormState } from "./state";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());
vi.mock("next/navigation", async () => (await import("@/test/next-mocks")).mockNextNavigation());

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ offerId: "101", source: "search", ...fields })) data.set(key, value);
  return data;
}

function recordCalls() {
  const calls: Array<{ path: string; candidate: string | null; body: unknown }> = [];
  const record = async ({ request }: { request: Request }) => {
    calls.push({
      path: new URL(request.url).pathname,
      candidate: request.headers.get("x-demo-candidate-id"),
      body: await request.json(),
    });
  };
  server.use(
    http.put(`${CANDIDATES}/candidate/consents`, async (info) => {
      await record(info);
      return HttpResponse.json({ items: [] });
    }),
    http.post(`${APPLICATIONS}/applications`, async (info) => {
      await record(info);
      return HttpResponse.json({ id: 50001, offerId: 101, stage: "new", submittedAt: "2026-12-03T10:00:00Z" }, { status: 201 });
    }),
  );
  return calls;
}

beforeEach(() => {
  demoCookie.value = "2003";
});

describe("submitApplication", () => {
  it("requires consent for this recruitment before calling any service", async () => {
    const calls = recordCalls();

    const state = await submitApplication(initialApplicationFormState, form({ coverLetter: "Dzień dobry" }));

    expect(state.fieldErrors).toEqual({ consentCurrentRecruitment: ["Zgoda na udział w rekrutacji jest wymagana."] });
    expect(state.values?.coverLetter).toBe("Dzień dobry");
    expect(calls).toEqual([]);
  });

  it("saves consents, submits the application and shows the confirmation", async () => {
    const calls = recordCalls();

    const result = submitApplication(
      initialApplicationFormState,
      form({ coverLetter: " Chętnie dołączę. ", consentCurrentRecruitment: "on" }),
    );

    await expect(result).rejects.toEqual(new RedirectSignal("/offers/101/apply/sent"));
    expect(calls).toEqual([
      { path: "/candidate/consents", candidate: "2003", body: { type: "current_recruitment", granted: true } },
      { path: "/candidate/consents", candidate: "2003", body: { type: "future_recruitment", granted: false } },
      {
        path: "/applications",
        candidate: "2003",
        body: { offerId: 101, source: "search", coverLetter: "Chętnie dołączę.", consentCurrentRecruitment: true },
      },
    ]);
  });

  it("keeps the future recruitment consent when it is checked", async () => {
    const calls = recordCalls();

    await submitApplication(
      initialApplicationFormState,
      form({ consentCurrentRecruitment: "on", consentFutureRecruitment: "on" }),
    ).catch(() => {});

    expect(calls[1]?.body).toEqual({ type: "future_recruitment", granted: true });
  });

  it("explains when the offer stopped accepting applications", async () => {
    recordCalls();
    server.use(
      http.post(`${APPLICATIONS}/applications`, () =>
        HttpResponse.json(
          { title: "Konflikt", status: 409, detail: "Ogłoszenie nie przyjmuje już aplikacji." },
          { status: 409, headers: { "Content-Type": "application/problem+json" } },
        ),
      ),
    );

    const state = await submitApplication(initialApplicationFormState, form({ consentCurrentRecruitment: "on" }));

    expect(state).toMatchObject({ status: "error", message: "Ogłoszenie nie przyjmuje już aplikacji." });
  });
});
