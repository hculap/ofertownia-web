import { DEMO_CANDIDATE_COOKIE, parseCandidateId, switchDemoUser } from "@ofertownia/dev-auth";

export function POST(request: Request) {
  return switchDemoUser(request, { cookie: DEMO_CANDIDATE_COOKIE, accept: (value) => parseCandidateId(value) !== null });
}
