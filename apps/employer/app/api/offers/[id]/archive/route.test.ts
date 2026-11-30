// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { employerOffer } from "@/test/fixtures";
import { OFFERS, server } from "@/test/server";
import { POST } from "./route";

function archiveRequest(cookie = "ofertownia-demo-employer=2:21") {
  return new NextRequest("http://localhost:3001/api/offers/108/archive", { method: "POST", headers: { cookie } });
}

const context = (id: string) => ({ params: Promise.resolve({ id }) });

describe("POST /api/offers/[id]/archive", () => {
  it("archives the offer as the demo employer from the cookie", async () => {
    const calls: Array<{ id: unknown; employer: string | null; user: string | null }> = [];
    server.use(
      http.post(`${OFFERS}/employer/offers/:id/archive`, ({ request, params }) => {
        calls.push({ id: params.id, employer: request.headers.get("x-demo-employer-id"), user: request.headers.get("x-demo-user-id") });
        return HttpResponse.json(employerOffer({ id: 108, status: "archived", archivedAt: "2026-12-03T10:00:00Z" }));
      }),
    );

    const response = await POST(archiveRequest(), context("108"));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ id: 108, status: "archived" });
    expect(calls).toEqual([{ id: "108", employer: "2", user: "21" }]);
  });

  it("uses employer 1, user 11 without a cookie", async () => {
    let employer: string | null = null;
    server.use(
      http.post(`${OFFERS}/employer/offers/:id/archive`, ({ request }) => {
        employer = `${request.headers.get("x-demo-employer-id")}:${request.headers.get("x-demo-user-id")}`;
        return HttpResponse.json(employerOffer({ status: "archived" }));
      }),
    );

    await POST(archiveRequest(""), context("101"));

    expect(employer).toBe("1:11");
  });

  it("passes a conflict with its explanation through", async () => {
    server.use(
      http.post(`${OFFERS}/employer/offers/:id/archive`, () =>
        HttpResponse.json(
          { title: "Konflikt", status: 409, detail: "Ogłoszenie w tym statusie nie może zostać zarchiwizowane." },
          { status: 409, headers: { "Content-Type": "application/problem+json" } },
        ),
      ),
    );

    const response = await POST(archiveRequest(), context("106"));

    expect(response.status).toBe(409);
    expect(response.headers.get("content-type")).toBe("application/problem+json");
    await expect(response.json()).resolves.toMatchObject({
      detail: "Ogłoszenie w tym statusie nie może zostać zarchiwizowane.",
    });
  });

  it("reports another employer's offer as not found", async () => {
    server.use(
      http.post(`${OFFERS}/employer/offers/:id/archive`, () =>
        HttpResponse.json(
          { title: "Nie znaleziono", status: 404, detail: "Nie znaleziono ogłoszenia." },
          { status: 404, headers: { "Content-Type": "application/problem+json" } },
        ),
      ),
    );

    const response = await POST(archiveRequest("ofertownia-demo-employer=1:11"), context("108"));

    expect(response.status).toBe(404);
  });

  it("answers 502 when the service is unreachable", async () => {
    server.use(http.post(`${OFFERS}/employer/offers/:id/archive`, () => HttpResponse.error()));
    const silence = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(archiveRequest(), context("101"));

    expect(response.status).toBe(502);
    silence.mockRestore();
  });

  it("rejects an invalid id without calling the service", async () => {
    const response = await POST(archiveRequest(), context("abc"));

    expect(response.status).toBe(404);
  });
});
