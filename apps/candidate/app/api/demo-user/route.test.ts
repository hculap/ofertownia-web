// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { APPLICATIONS, server } from "@/test/server";
import { POST as recordFormView } from "../offers/[id]/form-views/route";
import { POST } from "./route";

function switchRequest(user: string) {
  const body = new FormData();
  body.set("user", user);
  return new Request("http://localhost:3000/api/demo-user", {
    method: "POST",
    body,
    headers: { host: "localhost:3000", referer: "http://localhost:3000/my-applications" },
  });
}

describe("POST /api/demo-user", () => {
  it("stores the candidate in the candidate app's own cookie and goes back to the page", async () => {
    const response = await POST(switchRequest("2004"));

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/my-applications");
    expect(response.headers.get("set-cookie")).toMatch(/^ofertownia-demo-candidate=2004;/);
  });

  it("rejects an employer value", async () => {
    const response = await POST(switchRequest("1:11"));

    expect(response.status).toBe(400);
  });

  it("ignores the employer panel's cookie", async () => {
    let candidate: string | null = null;
    server.use(
      http.post(`${APPLICATIONS}/offers/:offerId/form-views`, ({ request }) => {
        candidate = request.headers.get("x-demo-candidate-id");
        return new HttpResponse(null, { status: 204 });
      }),
    );
    const request = new NextRequest("http://localhost:3000/api/offers/101/form-views", {
      method: "POST",
      headers: { cookie: "ofertownia-demo-employer=2:21; ofertownia-demo-candidate=2007" },
    });

    await recordFormView(request, { params: Promise.resolve({ id: "101" }) });

    expect(candidate).toBe("2007");
  });
});
