import { http, HttpResponse } from "msw";
import type { ApplicationStage, OfferCategory, OfferStatus } from "../types";
import { demoEmployer, invalid, notFound, problem, unauthorized } from "./problem";
import { candidateSummary, type MockOffer, type MockStore } from "./store";

const OFFER_STATUSES: readonly OfferStatus[] = ["draft", "published", "expired", "archived"];
const OFFER_CATEGORIES: readonly OfferCategory[] = [
  "it",
  "sprzedaz",
  "obsluga-klienta",
  "logistyka",
  "finanse",
  "marketing",
  "administracja",
];
const STAGES: readonly ApplicationStage[] = ["new", "in_review", "interview", "offer", "hired", "rejected"];
const PUBLICATION_DAYS = 30;

export interface ServiceUrls {
  offers: string;
  applications: string;
}

function employerOffer(offer: MockOffer) {
  const { employerId: _employerId, description: _description, ...item } = offer;
  return item;
}

function employerOfferDetails(offer: MockOffer) {
  const { employerId: _employerId, ...details } = offer;
  return details;
}

type OfferValues = Pick<MockOffer, "title" | "description" | "city" | "category" | "salaryMin" | "salaryMax">;

type OfferValidation = { ok: true; values: OfferValues } | { ok: false; errors: Record<string, string[]> };

function validateOffer(body: unknown): OfferValidation {
  const input = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const errors: Record<string, string[]> = {};
  const text = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const amount = (key: string) => (input[key] === undefined || input[key] === null ? null : input[key]);

  const title = text("title");
  const description = text("description");
  const city = text("city");
  const category = input.category;
  const salaryMin = amount("salaryMin");
  const salaryMax = amount("salaryMax");

  if (!title) errors.title = ["Tytuł jest wymagany."];
  else if (title.length < 5 || title.length > 120) errors.title = ["Tytuł musi mieć od 5 do 120 znaków."];
  if (!description) errors.description = ["Opis jest wymagany."];
  else if (description.length > 5000) errors.description = ["Opis może mieć najwyżej 5000 znaków."];
  if (!city) errors.city = ["Miasto jest wymagane."];
  else if (city.length > 60) errors.city = ["Nazwa miasta może mieć najwyżej 60 znaków."];
  if (category === undefined || category === null || category === "") errors.category = ["Kategoria jest wymagana."];
  else if (!OFFER_CATEGORIES.includes(category as OfferCategory)) {
    errors.category = [`Nieznana kategoria. Dozwolone wartości: ${OFFER_CATEGORIES.join(", ")}.`];
  }
  for (const [key, value] of [
    ["salaryMin", salaryMin],
    ["salaryMax", salaryMax],
  ] as const) {
    if (value !== null && (!Number.isInteger(value) || (value as number) < 0)) {
      errors[key] = ["Wynagrodzenie nie może być ujemne."];
    }
  }
  const bothAmounts = !errors.salaryMin && !errors.salaryMax && salaryMin !== null && salaryMax !== null;
  if (bothAmounts && (salaryMax as number) < (salaryMin as number)) {
    errors.salaryMax = ["Wynagrodzenie maksymalne nie może być niższe niż minimalne."];
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    values: {
      title,
      description,
      city,
      category: category as OfferCategory,
      salaryMin: salaryMin as number | null,
      salaryMax: salaryMax as number | null,
    },
  };
}

/** Endpointy usług ogłoszeń i aplikacji, z których korzysta panel pracodawcy. */
export function createEmployerHandlers(store: MockStore, urls: ServiceUrls) {
  const offersUrl = urls.offers.replace(/\/+$/, "");
  const applicationsUrl = urls.applications.replace(/\/+$/, "");

  const ownOffer = (employerId: number, id: unknown) =>
    store.offers.find((offer) => offer.id === Number(id) && offer.employerId === employerId);
  const ownApplication = (employerId: number, id: unknown) =>
    store.applications.find((application) => application.id === Number(id) && application.employerId === employerId);

  return [
    http.get(`${offersUrl}/employer/profile`, ({ request }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const employer = store.employers.find((candidate) => candidate.id === demo.employerId);
      const user = employer?.users.find((candidate) => candidate.id === demo.userId);
      if (!employer || !user) return notFound("Nie znaleziono pracodawcy ani osoby z nagłówków.");
      return HttpResponse.json({
        employerId: employer.id,
        employerName: employer.name,
        userId: user.id,
        userDisplayName: user.displayName,
      });
    }),

    http.get(`${offersUrl}/internal/employers`, () =>
      HttpResponse.json({
        items: store.employers.map(({ id, name, users }) => ({ id, name, users })),
      }),
    ),

    http.get(`${offersUrl}/internal/offers/:id`, ({ params }) => {
      const offer = store.offers.find((candidate) => candidate.id === Number(params.id));
      if (!offer) return notFound("Nie znaleziono ogłoszenia.");
      const employer = store.employers.find((candidate) => candidate.id === offer.employerId);
      return HttpResponse.json({
        id: offer.id,
        title: offer.title,
        employerId: offer.employerId,
        employerName: employer?.name ?? "",
        employerContactEmail: employer?.contactEmail ?? "",
        city: offer.city,
        category: offer.category,
        status: offer.status,
        publishedAt: offer.publishedAt,
        expiresAt: offer.expiresAt,
        acceptsApplications: offer.status === "published",
      });
    }),

    http.get(`${offersUrl}/employer/offers`, ({ request }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const status = new URL(request.url).searchParams.get("status");
      if (status && !OFFER_STATUSES.includes(status as OfferStatus)) {
        return invalid({ status: [`Nieznany status ogłoszenia. Dozwolone wartości: ${OFFER_STATUSES.join(", ")}.`] });
      }
      const items = store.offers
        .filter((offer) => offer.employerId === demo.employerId && (!status || offer.status === status))
        .sort((a, b) => (b.publishedAt ?? b.createdAt).localeCompare(a.publishedAt ?? a.createdAt) || b.id - a.id)
        .map(employerOffer);
      return HttpResponse.json({ items });
    }),

    http.get(`${offersUrl}/employer/offers/:id`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const offer = ownOffer(demo.employerId, params.id);
      return offer ? HttpResponse.json(employerOfferDetails(offer)) : notFound("Nie znaleziono ogłoszenia.");
    }),

    http.post(`${offersUrl}/employer/offers`, async ({ request }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const result = validateOffer(await request.json().catch(() => null));
      if (!result.ok) return invalid(result.errors);
      const offer: MockOffer = {
        id: store.nextOfferId++,
        employerId: demo.employerId,
        ...result.values,
        status: "draft",
        createdAt: new Date().toISOString(),
        publishedAt: null,
        expiresAt: null,
        archivedAt: null,
      };
      store.offers.push(offer);
      return HttpResponse.json(employerOfferDetails(offer), { status: 201 });
    }),

    http.put(`${offersUrl}/employer/offers/:id`, async ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const offer = ownOffer(demo.employerId, params.id);
      if (!offer) return notFound("Nie znaleziono ogłoszenia.");
      if (offer.status !== "draft" && offer.status !== "published") {
        return problem(409, "Konflikt", "Ogłoszenie w tym statusie nie może być edytowane.");
      }
      const result = validateOffer(await request.json().catch(() => null));
      if (!result.ok) return invalid(result.errors);
      Object.assign(offer, result.values);
      return HttpResponse.json(employerOfferDetails(offer));
    }),

    http.post(`${offersUrl}/employer/offers/:id/publish`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const offer = ownOffer(demo.employerId, params.id);
      if (!offer) return notFound("Nie znaleziono ogłoszenia.");
      if (offer.status !== "draft") return problem(409, "Konflikt", "Ogłoszenie w tym statusie nie może zostać opublikowane.");
      const now = new Date();
      offer.status = "published";
      offer.publishedAt = now.toISOString();
      offer.expiresAt = new Date(now.getTime() + PUBLICATION_DAYS * 24 * 60 * 60 * 1000).toISOString();
      return HttpResponse.json(employerOfferDetails(offer));
    }),

    http.post(`${offersUrl}/employer/offers/:id/archive`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const offer = ownOffer(demo.employerId, params.id);
      if (!offer) return notFound("Nie znaleziono ogłoszenia.");
      if (offer.status !== "published" && offer.status !== "expired") {
        return problem(409, "Konflikt", "Ogłoszenie w tym statusie nie może zostać zarchiwizowane.");
      }
      offer.status = "archived";
      offer.archivedAt = new Date().toISOString();
      return HttpResponse.json(employerOfferDetails(offer));
    }),

    http.get(`${applicationsUrl}/employer/offers/:offerId/applications`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      if (!ownOffer(demo.employerId, params.offerId)) return notFound("Nie znaleziono ogłoszenia.");
      const stage = new URL(request.url).searchParams.get("stage");
      if (stage && !STAGES.includes(stage as ApplicationStage)) return invalid({ stage: ["Nieznany etap."] });
      const items = store.applications
        .filter((application) => application.offerId === Number(params.offerId) && (!stage || application.stage === stage))
        .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt) || b.id - a.id)
        .map((application) => ({
          id: application.id,
          candidate: candidateSummary(store, application.candidateId),
          submittedAt: application.submittedAt,
          source: application.source,
          stage: application.stage,
          rating: application.rating,
          viewed: application.viewedAt !== null,
        }));
      return HttpResponse.json({ offerId: Number(params.offerId), items });
    }),

    http.get(`${applicationsUrl}/employer/applications/:id`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const application = ownApplication(demo.employerId, params.id);
      if (!application) return notFound("Nie znaleziono aplikacji.");
      const { candidateId, employerId: _employerId, ...details } = application;
      return HttpResponse.json({ ...details, candidate: candidateSummary(store, candidateId) });
    }),

    http.post(`${applicationsUrl}/employer/applications/:id/viewed`, ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const application = ownApplication(demo.employerId, params.id);
      if (!application) return notFound("Nie znaleziono aplikacji.");
      application.viewedAt ??= new Date().toISOString();
      return new HttpResponse(null, { status: 204 });
    }),

    http.put(`${applicationsUrl}/employer/applications/:id/stage`, async ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const application = ownApplication(demo.employerId, params.id);
      if (!application) return notFound("Nie znaleziono aplikacji.");
      const body = (await request.json().catch(() => null)) as { stage?: unknown } | null;
      const stage = body?.stage as ApplicationStage;
      if (!STAGES.includes(stage)) return invalid({ stage: ["Nieznany etap."] });
      if (stage === application.stage) return HttpResponse.json({ id: application.id, stage, changed: false });
      application.stageHistory.push({
        fromStage: application.stage,
        toStage: stage,
        changedByUserId: demo.userId,
        changedAt: new Date().toISOString(),
      });
      application.stage = stage;
      return HttpResponse.json({ id: application.id, stage, changed: true });
    }),

    http.put(`${applicationsUrl}/employer/applications/:id/rating`, async ({ request, params }) => {
      const demo = demoEmployer(request);
      if (!demo) return unauthorized();
      const application = ownApplication(demo.employerId, params.id);
      if (!application) return notFound("Nie znaleziono aplikacji.");
      const body = (await request.json().catch(() => null)) as { rating?: unknown } | null;
      const rating = body?.rating;
      if (typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5) {
        return invalid({ rating: ["Ocena musi być liczbą od 1 do 5."] });
      }
      application.rating = rating;
      return HttpResponse.json({ id: application.id, rating });
    }),
  ];
}
