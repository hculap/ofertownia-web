import { employerFromRequest } from "@/lib/demo-user";
import { readJsonObject } from "@/lib/http";
import { parseId } from "@/lib/params";
import { employerApis } from "@/lib/services";
import { errorResponse, problemResponse, validationProblemResponse } from "@ofertownia/api-client";
import type { NextRequest } from "next/server";

/** Ocena aplikacji w skali 1–5. */
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const applicationId = parseId((await params).id);
  if (applicationId === null) {
    return problemResponse(404, "Nie znaleziono", "Nie znaleziono aplikacji.");
  }
  const body = await readJsonObject(request);
  const rating = body?.rating;
  if (typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return validationProblemResponse({ rating: ["Ocena musi być liczbą od 1 do 5."] });
  }

  try {
    const result = await employerApis(employerFromRequest(request)).applications.rateApplication(applicationId, rating);
    return Response.json(result);
  } catch (error) {
    return errorResponse(error);
  }
}
