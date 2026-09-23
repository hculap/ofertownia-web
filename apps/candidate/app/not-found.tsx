import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notice">
      <h1>Nie znaleziono strony</h1>
      <p>Ta oferta albo strona nie istnieje.</p>
      <p>
        <Link href="/">Wróć do listy ofert</Link>
      </p>
    </div>
  );
}
