// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { APPLICATIONS, server } from "@/test/server";
import { PUT as putRating } from "./rating/route";
import { PUT as putStage } from "./stage/route";
import { POST as postViewed } from "./viewed/route";

const context = (id: string) => ({ params: Promise.resolve({ id }) });

function request(path: string, method: string, body?: unknown) {
  return new NextRequest(`http://localhost:3001${path}`, {
    method,
    headers: { cookie: "ofertownia-demo-employer=1:12", "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

describe("application route handlers", () => {
  it("marks an application as viewed by the person from the cookie", async () => {
    let user: string | null = null;
    server.use(
      http.post(`${APPLICATIONS}/employer/applications/30001/viewed`, ({ request: incoming }) => {
        user = incoming.headers.get("x-demo-user-id");
        return new HttpResponse(null, { status: 204 });
      }),
    );

    const response = await postViewed(request("/api/applications/30001/viewed", "POST"), context("30001"));

    expect(response.status).toBe(204);
    expect(user).toBe("12");
  });

  it("forwards a stage change", async () => {
    let sent: unknown;
    server.use(
      http.put(`${APPLICATIONS}/employer/applications/30001/stage`, async ({ request: incoming }) => {
        sent = await incoming.json();
        return HttpResponse.json({ id: 30001, stage: "interview", changed: true });
      }),
    );

    const response = await putStage(request("/api/applications/30001/stage", "PUT", { stage: "interview" }), context("30001"));

    expect(response.status).toBe(200);
    expect(sent).toEqual({ stage: "interview" });
  });

  it("rejects an unknown stage without calling the service", async () => {
    const response = await putStage(request("/api/applications/30001/stage", "PUT", { stage: "hired!" }), context("30001"));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      type: "https://tools.ietf.org/html/rfc9110#section-15.5.1",
      title: "Nieprawidłowe dane",
      status: 400,
      errors: { stage: ["Wybierz etap z listy."] },
    });
  });

  it.each([0, 6, 2.5, "5", null])("rejects rating %s", async (rating) => {
    const response = await putRating(request("/api/applications/30001/rating", "PUT", { rating }), context("30001"));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      title: "Nieprawidłowe dane",
      errors: { rating: ["Ocena musi być liczbą od 1 do 5."] },
    });
  });

  it("passes not found from the service through", async () => {
    server.use(
      http.put(`${APPLICATIONS}/employer/applications/30001/rating`, () =>
        HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: 404, headers: { "Content-Type": "application/problem+json" } }),
      ),
    );

    const response = await putRating(request("/api/applications/30001/rating", "PUT", { rating: 4 }), context("30001"));

    expect(response.status).toBe(404);
  });
});
