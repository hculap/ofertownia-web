import { parseCandidateId, switchDemoUser } from "@ofertownia/dev-auth";

export function POST(request: Request) {
  return switchDemoUser(request, { accept: (value) => parseCandidateId(value) !== null });
}
