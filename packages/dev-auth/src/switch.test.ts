import { describe, expect, it } from "vitest";
import { parseCandidateId } from "./candidate";
import { DEMO_CANDIDATE_COOKIE } from "./cookie";
import { switchDemoUser } from "./switch";

function switchRequest(user: string, referer?: string, url = "http://localhost:3000/api/demo-user", host = "localhost:3000") {
  const body = new FormData();
  body.set("user", user);
  return new Request(url, {
    method: "POST",
    body,
    headers: { host, ...(referer ? { referer } : {}) },
  });
}

const options = { cookie: DEMO_CANDIDATE_COOKIE, accept: (value: string) => parseCandidateId(value) !== null };

describe("switchDemoUser", () => {
  it("stores the choice in the cookie and goes back to the page", async () => {
    const response = await switchDemoUser(switchRequest("2004", "http://localhost:3000/profile"), options);

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/profile");
    expect(response.headers.get("set-cookie")).toMatch(/^ofertownia-demo-candidate=2004; Path=\/;.*HttpOnly/);
  });

  it("keeps the query string of the page", async () => {
    const response = await switchDemoUser(switchRequest("2004", "http://localhost:3000/?city=Gda%C5%84sk&src=list"), options);

    expect(response.headers.get("location")).toBe("/?city=Gda%C5%84sk&src=list");
  });

  it("goes back to the page when the server listens on another address than the browser uses", async () => {
    const request = switchRequest("2004", "http://localhost:3000/offers/101", "http://0.0.0.0:3000/api/demo-user");

    const response = await switchDemoUser(request, options);

    expect(response.headers.get("location")).toBe("/offers/101");
  });

  it("goes home for a referer from another site", async () => {
    const response = await switchDemoUser(switchRequest("2004", "https://example.test/profile"), options);

    expect(response.headers.get("location")).toBe("/");
  });

  it("goes home for a referer on the same host on another port", async () => {
    const response = await switchDemoUser(switchRequest("2004", "http://localhost:3001/offers/101"), options);

    expect(response.headers.get("location")).toBe("/");
  });

  it.each(["http://localhost:3000//example.test/profile", "http://localhost:3000/\\example.test/profile"])(
    "goes home instead of following %s to another site",
    async (referer) => {
      const response = await switchDemoUser(switchRequest("2004", referer), options);

      expect(response.headers.get("location")).toBe("/");
    },
  );

  it("goes home without a referer", async () => {
    const response = await switchDemoUser(switchRequest("2004"), options);

    expect(response.headers.get("location")).toBe("/");
  });

  it("can always go home", async () => {
    const response = await switchDemoUser(switchRequest("2004", "http://localhost:3000/offers/101"), { ...options, returnTo: "home" });

    expect(response.headers.get("location")).toBe("/");
  });

  it("rejects values the app does not accept", async () => {
    const response = await switchDemoUser(switchRequest("1:11"), options);

    expect(response.status).toBe(400);
    expect(response.headers.get("set-cookie")).toBeNull();
    await expect(response.json()).resolves.toEqual({
      type: "https://tools.ietf.org/html/rfc9110#section-15.5.1",
      title: "Nieprawidłowe dane",
      status: 400,
      errors: { user: ["Wybierz użytkownika z listy."] },
    });
  });
});
