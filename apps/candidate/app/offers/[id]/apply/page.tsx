import { ProfilePreview } from "@/components/ProfilePreview";
import { RecordView } from "@/components/RecordView";
import { currentCandidateId } from "@/lib/demo-user";
import { acceptsApplications, getOffer } from "@/lib/offers";
import { getProfile } from "@/lib/profile";
import { firstValue, parseId, parseSource, type SearchParams } from "@/lib/search-params";
import { candidatesApi } from "@/lib/services";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { submitApplication } from "./actions";
import { ApplicationForm } from "./ApplicationForm";

export const metadata: Metadata = { title: "Aplikuj" };

export default async function ApplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const offerId = parseId((await params).id);
  if (offerId === null) notFound();
  const source = parseSource(firstValue((await searchParams).src));
  const offer = (await getOffer(offerId)) ?? notFound();

  const header = (
    <>
      <p className="breadcrumbs">
        <Link href={`/offers/${offer.id}?src=${source}`}>{offer.title}</Link>
      </p>
      <h1>Aplikacja na stanowisko {offer.title}</h1>
      <p className="lead">
        {offer.employerName}, {offer.city}
      </p>
    </>
  );

  if (!acceptsApplications(offer)) {
    return (
      <div className="narrow">
        {header}
        <p className="notice notice--warning" role="status">
          To ogłoszenie nie przyjmuje już aplikacji
        </p>
      </div>
    );
  }

  const candidateId = await currentCandidateId();
  const [profile, consents] = await Promise.all([getProfile(candidateId), candidatesApi(candidateId).getConsents()]);
  const futureConsentGranted = consents.items.some((consent) => consent.type === "future_recruitment" && consent.granted);

  return (
    <div className="narrow">
      <RecordView endpoint={`/api/offers/${offer.id}/form-views`} source={source} />
      {header}
      {profile === null ? (
        <p className="notice notice--warning" role="status">
          Nie znaleziono Twojego profilu kandydata, więc nie możesz teraz aplikować.
        </p>
      ) : (
        <>
          <section className="panel" aria-labelledby="profile-preview-title">
            <h2 id="profile-preview-title">Twoje dane</h2>
            <ProfilePreview profile={profile} />
            <p>
              <Link href="/profile">Zmień dane w profilu</Link>
            </p>
          </section>
          <ApplicationForm
            offerId={offer.id}
            source={source}
            futureConsentGranted={futureConsentGranted}
            action={submitApplication}
          />
        </>
      )}
    </div>
  );
}
