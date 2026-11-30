import { currentCandidateId } from "@/lib/demo-user";
import { getConsents, getProfile } from "@/lib/profile";
import type { Metadata } from "next";
import { saveProfile } from "./actions";
import { ProfileForm } from "./ProfileForm";

export const metadata: Metadata = { title: "Profil" };

export default async function ProfilePage() {
  const candidateId = await currentCandidateId();
  const [profile, consents] = await Promise.all([getProfile(candidateId), getConsents(candidateId)]);

  if (profile === null || consents === null) {
    return (
      <div className="narrow">
        <h1>Profil</h1>
        <p className="notice notice--warning" role="status">
          {consents === null
            ? "Nie znaleziono Twojego profilu kandydata."
            : "Ten profil został zanonimizowany i nie można go już edytować."}
        </p>
      </div>
    );
  }

  const granted = (type: string) => consents.some((consent) => consent.type === type && consent.granted);

  return (
    <div className="narrow">
      <h1>Profil</h1>
      <p className="lead">Te dane widzi pracodawca, gdy aplikujesz na ogłoszenie.</p>
      <ProfileForm
        action={saveProfile}
        initialValues={{
          firstName: profile.firstName,
          lastName: profile.lastName,
          email: profile.email ?? "",
          phone: profile.phone ?? "",
          city: profile.city ?? "",
          headline: profile.headline ?? "",
          experience: profile.experience ?? "",
          skills: profile.skills.join(", "),
          consentCurrentRecruitment: granted("current_recruitment"),
          consentFutureRecruitment: granted("future_recruitment"),
        }}
      />
    </div>
  );
}
