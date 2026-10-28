import { afterAll, describe, expect, it } from "vitest";
import { createOffersClient } from "../offers";
import { setServiceFetch } from "../http";
import { startMockServer } from "./node";

describe("startMockServer", () => {
  const server = startMockServer();

  afterAll(() => {
    server.close();
    setServiceFetch(undefined);
  });

  it("answers employer endpoints at the configured service address", async () => {
    const offers = createOffersClient({
      baseUrl: "http://localhost:5101",
      headers: { "X-Demo-Employer-Id": "1", "X-Demo-User-Id": "11" },
    });

    const profile = await offers.getEmployerProfile();

    expect(profile.employerName).toBe("Kotwica Software");
  });

  it("starts only once per process", () => {
    expect(startMockServer()).toBe(server);
  });
});
