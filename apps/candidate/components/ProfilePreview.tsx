import type { CandidateProfile } from "@ofertownia/api-client";

function orDash(value: string | null): string {
  return value?.trim() ? value : "—";
}

/** Dane z profilu, które pracodawca zobaczy razem z aplikacją. Tylko do odczytu. */
export function ProfilePreview({ profile }: { profile: CandidateProfile }) {
  return (
    <dl className="details">
      <div>
        <dt>Imię i nazwisko</dt>
        <dd>
          {profile.firstName} {profile.lastName}
        </dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>{orDash(profile.email)}</dd>
      </div>
      <div>
        <dt>Telefon</dt>
        <dd>{orDash(profile.phone)}</dd>
      </div>
      <div>
        <dt>Miasto</dt>
        <dd>{orDash(profile.city)}</dd>
      </div>
      <div>
        <dt>Stanowisko</dt>
        <dd>{orDash(profile.headline)}</dd>
      </div>
    </dl>
  );
}
