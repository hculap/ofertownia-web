import type {
  ApplicationSource,
  ApplicationStage,
  CandidateSummary,
  OfferCategory,
  OfferStatus,
  StageChange,
} from "../types";
import applicationsData from "./data/applications.json";
import offersData from "./data/offers.json";
import { dataDay, seedTime, seedTimeOrNull } from "./seed-time";

export interface MockEmployer {
  id: number;
  name: string;
  contactEmail: string;
  users: Array<{ id: number; displayName: string }>;
}

export interface MockOffer {
  id: number;
  employerId: number;
  title: string;
  description: string;
  city: string;
  category: OfferCategory;
  salaryMin: number | null;
  salaryMax: number | null;
  status: OfferStatus;
  createdAt: string;
  publishedAt: string | null;
  expiresAt: string | null;
  archivedAt: string | null;
}

export interface MockApplication {
  id: number;
  offerId: number;
  employerId: number;
  candidateId: number;
  source: ApplicationSource;
  stage: ApplicationStage;
  rating: number | null;
  coverLetter: string;
  submittedAt: string;
  viewedAt: string | null;
  stageHistory: StageChange[];
}

export interface MockStore {
  dataDay: Date;
  employers: MockEmployer[];
  offers: MockOffer[];
  applications: MockApplication[];
  candidates: Map<number, CandidateSummary>;
  nextOfferId: number;
}

/**
 * Stan mocków w pamięci: wycinek danych przykładowych (ogłoszenia 101–108 z aplikacjami)
 * z czasami przeliczonymi względem dzisiejszego dnia. Zmiany z panelu żyją do restartu serwera.
 */
export function createMockStore(now: Date = new Date()): MockStore {
  const day = dataDay(now);

  return {
    dataDay: day,
    employers: offersData.employers,
    offers: offersData.offers.map((offer) => ({
      ...offer,
      category: offer.category as OfferCategory,
      status: offer.status as OfferStatus,
      createdAt: seedTime(offer.createdAt, day),
      publishedAt: seedTimeOrNull(offer.publishedAt, day),
      expiresAt: seedTimeOrNull(offer.expiresAt, day),
      archivedAt: seedTimeOrNull(offer.archivedAt, day),
    })),
    applications: applicationsData.applications.map((application) => ({
      ...application,
      source: application.source as ApplicationSource,
      stage: application.stage as ApplicationStage,
      submittedAt: seedTime(application.submittedAt, day),
      viewedAt: seedTimeOrNull(application.viewedAt, day),
      stageHistory: application.stageHistory.map((change) => ({
        fromStage: change.fromStage as ApplicationStage,
        toStage: change.toStage as ApplicationStage,
        changedByUserId: change.changedByUserId,
        changedAt: seedTime(change.changedAt, day),
      })),
    })),
    candidates: new Map(applicationsData.candidates.map((candidate) => [candidate.id, candidate])),
    nextOfferId: 1001,
  };
}

export function candidateSummary(store: MockStore, candidateId: number): CandidateSummary {
  return (
    store.candidates.get(candidateId) ?? { id: candidateId, displayName: `Kandydat ${candidateId}`, city: null, anonymized: false }
  );
}
