// @vitest-environment node
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { CANDIDATES, server } from "@/test/server";
import { saveProfile } from "./actions";

vi.mock("next/headers", async () => (await import("@/test/next-mocks")).mockNextHeaders());

function profileForm(overrides: Record<string, string> = {}) {
  const data = new FormData();
  const fields = {
    firstName: " Anna ",
    lastName: "Przykładowa",
    email: "anna@example.test",
    phone: "+48600100200",
    city: "Gdańsk",
    headline: "",
    experience: "Pięć lat w logistyce.",
    skills: "WMS, Excel , ,prawo jazdy kat. B",
    consentCurrentRecruitment: "on",
    ...overrides,
  };
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

describe("saveProfile", () => {
  it("sends the profile with consents for the demo candidate", async () => {
    let sent: { candidate: string | null; body: unknown } | undefined;
    server.use(
      http.put(`${CANDIDATES}/candidate/profile`, async ({ request }) => {
        sent = { candidate: request.headers.get("x-demo-candidate-id"), body: await request.json() };
        return HttpResponse.json({});
      }),
    );

    const state = await saveProfile({ status: "idle" }, profileForm());

    expect(state.status).toBe("saved");
    expect(sent).toEqual({
      candidate: "2003",
      body: {
        firstName: "Anna",
        lastName: "Przykładowa",
        email: "anna@example.test",
        phone: "+48600100200",
        city: "Gdańsk",
        headline: null,
        experience: "Pięć lat w logistyce.",
        skills: ["WMS", "Excel", "prawo jazdy kat. B"],
        consents: [
          { type: "current_recruitment", granted: true },
          { type: "future_recruitment", granted: false },
        ],
      },
    });
  });

  it("sends no phone when the field is empty", async () => {
    let body: { phone?: unknown } = {};
    server.use(
      http.put(`${CANDIDATES}/candidate/profile`, async ({ request }) => {
        body = (await request.json()) as { phone?: unknown };
        return HttpResponse.json({});
      }),
    );

    await saveProfile({ status: "idle" }, profileForm({ phone: "" }));

    expect(body.phone).toBeNull();
  });

  it("returns field errors from the service with the entered values", async () => {
    server.use(
      http.put(`${CANDIDATES}/candidate/profile`, () =>
        HttpResponse.json(
          { title: "Nieprawidłowe dane", status: 400, errors: { phone: ["Nieprawidłowy numer telefonu"] } },
          { status: 400, headers: { "Content-Type": "application/problem+json" } },
        ),
      ),
    );

    const state = await saveProfile({ status: "idle" }, profileForm({ phone: "+48abc" }));

    expect(state).toMatchObject({
      status: "error",
      fieldErrors: { phone: ["Nieprawidłowy numer telefonu"] },
      values: { phone: "+48abc", firstName: "Anna" },
    });
  });
});
