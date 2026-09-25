// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { OFFERS, server } from "@/test/server";
import { POST } from "./route";

function recordedViews() {
  const bodies: unknown[] = [];
  server.use(
    http.post(`${OFFERS}/offers/:id/views`, async ({ request, params }) => {
      bodies.push({ id: params.id, ...((await request.json()) as object) });
      return new HttpResponse(null, { status: 204 });
    }),
  );
  return bodies;
}

function viewRequest(body?: unknown) {
  return new NextRequest("http://localhost:3000/api/offers/101/views", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

const context = (id: string) => ({ params: Promise.resolve({ id }) });

describe("POST /api/offers/[id]/views", () => {
  it("records the view with the source from the page", async () => {
    const bodies = recordedViews();

    const response = await POST(viewRequest({ source: "search" }), context("101"));

    expect(response.status).toBe(204);
    expect(bodies).toEqual([{ id: "101", source: "search" }]);
  });

  it("treats a missing source as a direct visit", async () => {
    const bodies = recordedViews();

    await POST(viewRequest(), context("101"));

    expect(bodies).toEqual([{ id: "101", source: "direct" }]);
  });

  it("passes not found from the service through", async () => {
    server.use(
      http.post(`${OFFERS}/offers/:id/views`, () =>
        HttpResponse.json({ title: "Nie znaleziono", status: 404 }, { status: 404, headers: { "Content-Type": "application/problem+json" } }),
      ),
    );

    const response = await POST(viewRequest({ source: "list" }), context("106"));

    expect(response.status).toBe(404);
  });

  it("does not call the service for an invalid id", async () => {
    const bodies = recordedViews();

    const response = await POST(viewRequest({ source: "list" }), context("abc"));

    expect(response.status).toBe(404);
    expect(bodies).toEqual([]);
  });
});
