// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { APPLICATIONS, server } from "@/test/server";
import { POST } from "./route";

describe("POST /api/offers/[id]/form-views", () => {
  it("records the form view for the demo candidate", async () => {
    const seen: unknown[] = [];
    server.use(
      http.post(`${APPLICATIONS}/offers/:offerId/form-views`, async ({ request, params }) => {
        seen.push({
          offerId: params.offerId,
          candidate: request.headers.get("x-demo-candidate-id"),
          body: await request.json(),
        });
        return new HttpResponse(null, { status: 204 });
      }),
    );
    const request = new NextRequest("http://localhost:3000/api/offers/101/form-views", {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie: "ofertownia-demo-candidate=2006" },
      body: JSON.stringify({ source: "list" }),
    });

    const response = await POST(request, { params: Promise.resolve({ id: "101" }) });

    expect(response.status).toBe(204);
    expect(seen).toEqual([{ offerId: "101", candidate: "2006", body: { source: "list" } }]);
  });
});
