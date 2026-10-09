import "@ofertownia/ui/styles.css";
import "@ofertownia/ui/layout.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Panel pracodawcy | Ofertownia", template: "%s | Panel pracodawcy" },
  description: "Ogłoszenia i kandydaci w jednym miejscu.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <a className="skip-link" href="#tresc">
          Przejdź do treści
        </a>
        <SiteHeader />
        <main id="tresc" className="page">
          {children}
        </main>
      </body>
    </html>
  );
}
