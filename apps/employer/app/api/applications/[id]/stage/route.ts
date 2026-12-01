import { employerFromRequest } from "@/lib/demo-user";
import { readJsonObject } from "@/lib/http";
import { parseId, parseStage } from "@/lib/params";
import { employerApis } from "@/lib/services";
import { errorResponse, problemResponse, validationProblemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/** Zmiana etapu aplikacji, także odrzucenie (etap `rejected`). */
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const applicationId = parseId((await params).id);
  if (applicationId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono aplikacji.");
  }
  const body = await readJsonObject(request);
  const stage = parseStage(typeof body?.stage === "string" ? body.stage : undefined);
  if (!stage) {
    return validationProblemResponse({ stage: ["Wybierz etap z listy."] });
  }

  try {
    const result = await employerApis(employerFromRequest(request)).applications.changeApplicationStage(applicationId, stage);
    return Response.json(result);
  } catch (error) {
    return errorResponse(error);
  }
}
