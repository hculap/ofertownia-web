import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Aplikacja wysłana" };

export default function ApplicationSentPage() {
  return (
    <div className="narrow">
      <h1>Dziękujemy</h1>
      <p className="notice notice--success" role="status">
        Aplikacja wysłana. Potwierdzenie wysłaliśmy e-mailem.
      </p>
      <p className="link-row">
        <Link href="/my-applications">Moje aplikacje</Link>
        <Link href="/">Wróć do ofert</Link>
      </p>
    </div>
  );
}
