// @vitest-environment node
import { http, HttpResponse } from "msw";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { employerOffer } from "@/test/fixtures";
import { OFFERS, server } from "@/test/server";
import { POST as archive } from "../offers/[id]/archive/route";
import { POST } from "./route";

function switchRequest(user: string) {
  const body = new FormData();
  body.set("user", user);
  return new Request("http://localhost:3001/api/demo-user", {
    method: "POST",
    body,
    headers: { host: "localhost:3001", referer: "http://localhost:3001/offers/101" },
  });
}

describe("POST /api/demo-user", () => {
  it("stores the person in the employer panel's own cookie and goes to the offer list", async () => {
    const response = await POST(switchRequest("2:21"));

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/");
    expect(response.headers.get("set-cookie")).toMatch(/^ofertownia-demo-employer=2:21;/);
  });

  it("rejects a candidate value", async () => {
    const response = await POST(switchRequest("2001"));

    expect(response.status).toBe(400);
  });

  it("ignores the candidate app's cookie", async () => {
    let employer: string | null = null;
    server.use(
      http.post(`${OFFERS}/employer/offers/:id/archive`, ({ request }) => {
        employer = `${request.headers.get("x-demo-employer-id")}:${request.headers.get("x-demo-user-id")}`;
        return HttpResponse.json(employerOffer({ status: "archived" }));
      }),
    );
    const request = new NextRequest("http://localhost:3001/api/offers/101/archive", {
      method: "POST",
      headers: { cookie: "ofertownia-demo-candidate=2004; ofertownia-demo-employer=2:21" },
    });

    await archive(request, { params: Promise.resolve({ id: "101" }) });

    expect(employer).toBe("2:21");
  });
});
