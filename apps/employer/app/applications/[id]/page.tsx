import { ApplicationReview } from "@/components/ApplicationReview";
import { MarkViewed } from "@/components/MarkViewed";
import { currentEmployer } from "@/lib/demo-user";
import { getEmployerDirectory, personName } from "@/lib/directory";
import { getApplicationOrNotFound, getEmployerOfferOrNotFound } from "@/lib/offers";
import { parseId } from "@/lib/params";
import { FormattedDate, labelFor, sourceLabels, stageLabels } from "@ofertownia/ui";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ApplicationPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ApplicationPageProps): Promise<Metadata> {
  const applicationId = parseId((await params).id);
  if (applicationId === null) return {};
  const application = await getApplicationOrNotFound(applicationId);
  return { title: application.candidate.displayName };
}

export default async function ApplicationPage({ params }: ApplicationPageProps) {
  const applicationId = parseId((await params).id);
  if (applicationId === null) notFound();
  const application = await getApplicationOrNotFound(applicationId);
  const [offer, directory, employer] = await Promise.all([
    getEmployerOfferOrNotFound(application.offerId),
    getEmployerDirectory(),
    currentEmployer(),
  ]);
  const { candidate } = application;

  return (
    <>
      <MarkViewed applicationId={application.id} />
      <p className="breadcrumbs">
        <Link href="/">Ogłoszenia</Link> / <Link href={`/offers/${offer.id}`}>{offer.title}</Link>
      </p>
      <h1>{candidate.displayName}</h1>

      <div className="application-layout">
        <div>
          <section className="panel" aria-labelledby="kandydat">
            <h2 id="kandydat">Kandydat</h2>
            {candidate.anonymized && (
              <p className="notice notice--warning">Dane kandydata zostały zanonimizowane na jego prośbę.</p>
            )}
            <dl className="details">
              <div>
                <dt>Miasto</dt>
                <dd>{candidate.city ?? "Nie podano"}</dd>
              </div>
              <div>
                <dt>Aplikacja wysłana</dt>
                <dd>
                  <FormattedDate value={application.submittedAt} withTime />
                </dd>
              </div>
              <div>
                <dt>Źródło</dt>
                <dd>{labelFor(sourceLabels, application.source)}</dd>
              </div>
            </dl>
          </section>

          <section className="panel" aria-labelledby="list">
            <h2 id="list">List motywacyjny</h2>
            {application.coverLetter.trim() === "" ? (
              <p className="muted">Kandydat nie dołączył listu motywacyjnego.</p>
            ) : (
              application.coverLetter
                .split(/\n{2,}/)
                .filter((paragraph) => paragraph.trim() !== "")
                .map((paragraph, index) => <p key={index}>{paragraph}</p>)
            )}
          </section>
        </div>

        <aside>
          <section className="panel" aria-labelledby="ocena">
            <h2 id="ocena">Etap i ocena</h2>
            <ApplicationReview
              key={`${application.stage}-${application.rating}`}
              applicationId={application.id}
              stage={application.stage}
              rating={application.rating}
            />
          </section>

          <section className="panel" aria-labelledby="historia">
            <h2 id="historia">Historia etapów</h2>
            {application.stageHistory.length === 0 ? (
              <p className="muted">Etap nie był jeszcze zmieniany.</p>
            ) : (
              <ol className="history">
                {application.stageHistory.map((change) => (
                  <li key={`${change.changedAt}-${change.toStage}`}>
                    <span>
                      {labelFor(stageLabels, change.fromStage)} → <strong>{labelFor(stageLabels, change.toStage)}</strong>
                    </span>
                    <span className="muted">
                      <FormattedDate value={change.changedAt} withTime />, {personName(directory, employer.employerId, change.changedByUserId)}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
