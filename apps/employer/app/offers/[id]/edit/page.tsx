import { OfferForm } from "@/components/OfferForm";
import { getEmployerOfferOrNotFound, isEditable } from "@/lib/offers";
import { parseId } from "@/lib/params";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { updateOffer } from "../../actions";

export const metadata: Metadata = { title: "Edycja ogłoszenia" };

export default async function EditOfferPage({ params }: { params: Promise<{ id: string }> }) {
  const offerId = parseId((await params).id);
  if (offerId === null) notFound();
  const offer = await getEmployerOfferOrNotFound(offerId);

  return (
    <div className="narrow">
      <p className="breadcrumbs">
        <Link href={`/offers/${offer.id}`}>{offer.title}</Link>
      </p>
      <h1>Edycja ogłoszenia</h1>
      {isEditable(offer.status) ? (
        <OfferForm
          action={updateOffer.bind(null, offer.id)}
          submitLabel="Zapisz zmiany"
          cancelHref={`/offers/${offer.id}`}
          initialValues={{
            title: offer.title,
            description: offer.description,
            city: offer.city,
            category: offer.category,
            salaryMin: offer.salaryMin?.toString() ?? "",
            salaryMax: offer.salaryMax?.toString() ?? "",
          }}
        />
      ) : (
        <p className="notice notice--warning" role="status">
          Wygasłego ani archiwalnego ogłoszenia nie można edytować.
        </p>
      )}
    </div>
  );
}
