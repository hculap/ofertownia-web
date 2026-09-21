import { describe, expect, it } from "vitest";
import { parseCandidateId } from "./candidate";
import { switchDemoUser } from "./switch";

function switchRequest(user: string, referer?: string) {
  const body = new FormData();
  body.set("user", user);
  return new Request("http://localhost:3000/api/demo-user", {
    method: "POST",
    body,
    headers: referer ? { referer } : {},
  });
}

const accept = (value: string) => parseCandidateId(value) !== null;

describe("switchDemoUser", () => {
  it("stores the choice in the cookie and goes back to the page", async () => {
    const response = await switchDemoUser(switchRequest("2004", "http://localhost:3000/profile"), { accept });

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/profile");
    expect(response.headers.get("set-cookie")).toMatch(/^ofertownia-demo-user=2004; Path=\/;.*HttpOnly/);
  });

  it("goes home for a referer from another site", async () => {
    const response = await switchDemoUser(switchRequest("2004", "https://example.test/profile"), { accept });

    expect(response.headers.get("location")).toBe("/");
  });

  it("can always go home", async () => {
    const response = await switchDemoUser(switchRequest("2004", "http://localhost:3000/offers/101"), {
      accept,
      returnTo: "home",
    });

    expect(response.headers.get("location")).toBe("/");
  });

  it("rejects values the app does not accept", async () => {
    const response = await switchDemoUser(switchRequest("1:11"), { accept });

    expect(response.status).toBe(400);
    expect(response.headers.get("set-cookie")).toBeNull();
    await expect(response.json()).resolves.toMatchObject({ errors: { user: ["Wybierz użytkownika z listy."] } });
  });
});
