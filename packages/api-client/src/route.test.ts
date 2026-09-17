import { describe, expect, it, vi } from "vitest";
import { ApiError } from "./problem";
import { errorResponse, problemResponse } from "./route";

describe("errorResponse", () => {
  it("passes the service problem through", async () => {
    const response = errorResponse(
      new ApiError("POST", "/employer/offers/106/archive", 409, {
        title: "Konflikt",
        status: 409,
        detail: "Szkicu nie można zarchiwizować.",
      }),
    );

    expect(response.status).toBe(409);
    expect(response.headers.get("content-type")).toBe("application/problem+json");
    await expect(response.json()).resolves.toMatchObject({ title: "Konflikt", detail: "Szkicu nie można zarchiwizować." });
  });

  it("reports an unreachable service as 502", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = errorResponse(new TypeError("fetch failed"));

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toMatchObject({ title: "Usługa jest chwilowo niedostępna" });
  });
});

describe("problemResponse", () => {
  it("builds problem details", async () => {
    const response = problemResponse(404, "Nie znaleziono", "Nie znaleziono ogłoszenia.");

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({ title: "Nie znaleziono", status: 404, detail: "Nie znaleziono ogłoszenia." });
  });
});
