import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notice">
      <h1>Nie znaleziono</h1>
      <p>Tej strony nie ma albo należy do innego pracodawcy.</p>
      <p>
        <Link href="/">Wróć do ogłoszeń</Link>
      </p>
    </div>
  );
}
