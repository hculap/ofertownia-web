import "@ofertownia/ui/styles.css";
import "@ofertownia/ui/layout.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { currentCandidateId } from "@/lib/demo-user";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Ofertownia: oferty pracy", template: "%s | Ofertownia" },
  description: "Oferty pracy od sprawdzonych pracodawców. Aplikujesz w kilka minut.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const candidateId = await currentCandidateId();

  return (
    <html lang="pl">
      <body>
        <a className="skip-link" href="#tresc">
          Przejdź do treści
        </a>
        <SiteHeader candidateId={candidateId} />
        <main id="tresc" className="page">
          {children}
        </main>
      </body>
    </html>
  );
}
