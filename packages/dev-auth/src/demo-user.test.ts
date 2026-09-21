import { describe, expect, it } from "vitest";
import { candidateFromCookie, candidateHeaders, DEMO_CANDIDATES, parseCandidateId } from "./candidate";
import { employerFromCookie, employerHeaders, formatEmployer, parseEmployer } from "./employer";

describe("candidate demo user", () => {
  it("lists candidates 2001-2010 with plain labels", () => {
    expect(DEMO_CANDIDATES).toHaveLength(10);
    expect(DEMO_CANDIDATES[0]).toEqual({ id: 2001, label: "Kandydat 2001" });
    expect(DEMO_CANDIDATES[9]).toEqual({ id: 2010, label: "Kandydat 2010" });
  });

  it.each(["", "abc", "1:11", "-5", "0", "20.5"])("rejects %j", (value) => {
    expect(parseCandidateId(value)).toBeNull();
  });

  it("falls back to candidate 2001", () => {
    expect(candidateFromCookie(undefined)).toBe(2001);
    expect(candidateFromCookie("1:11")).toBe(2001);
    expect(candidateFromCookie("2007")).toBe(2007);
  });

  it("builds the candidate header", () => {
    expect(candidateHeaders(2005)).toEqual({ "X-Demo-Candidate-Id": "2005" });
  });
});

describe("employer demo user", () => {
  it("parses employer and user", () => {
    expect(parseEmployer("2:21")).toEqual({ employerId: 2, userId: 21 });
  });

  it.each(["", "2001", "2:", ":21", "a:b", "1:11:1"])("rejects %j", (value) => {
    expect(parseEmployer(value)).toBeNull();
  });

  it("falls back to employer 1, user 11", () => {
    expect(employerFromCookie("2001")).toEqual({ employerId: 1, userId: 11 });
  });

  it("formats the cookie value and headers", () => {
    const employer = { employerId: 3, userId: 32 };

    expect(formatEmployer(employer)).toBe("3:32");
    expect(employerHeaders(employer)).toEqual({ "X-Demo-Employer-Id": "3", "X-Demo-User-Id": "32" });
  });
});
