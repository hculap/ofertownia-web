import { OfferForm } from "@/components/OfferForm";
import { EMPTY_OFFER_FORM } from "@/lib/offer-form";
import type { Metadata } from "next";
import { createOffer } from "../actions";

export const metadata: Metadata = { title: "Nowe ogłoszenie" };

export default function NewOfferPage() {
  return (
    <div className="narrow">
      <h1>Nowe ogłoszenie</h1>
      <p className="lead">Ogłoszenie zapisze się jako szkic. Opublikujesz je z listy ogłoszeń.</p>
      <OfferForm initialValues={EMPTY_OFFER_FORM} action={createOffer} submitLabel="Zapisz szkic" cancelHref="/" />
    </div>
  );
}
