import { splitParagraphs } from "@ofertownia/ui";

/** Opis ogłoszenia: akapity rozdzielone pustą linią. */
export function OfferDescription({ text }: { text: string }) {
  return (
    <div className="offer-description">
      {splitParagraphs(text).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}
