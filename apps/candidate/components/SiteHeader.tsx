import { DEMO_CANDIDATES, DemoUserSwitcher } from "@ofertownia/dev-auth";
import { buttonClassName } from "@ofertownia/ui";
import Link from "next/link";
import { NavLink } from "./NavLink";

function candidateOptions(current: number) {
  const options = DEMO_CANDIDATES.map(({ id, label }) => ({ value: String(id), label }));
  return options.some((option) => option.value === String(current))
    ? options
    : [{ value: String(current), label: `Kandydat ${current}` }, ...options];
}

export function SiteHeader({ candidateId }: { candidateId: number }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand">
          Ofertownia
        </Link>
        <form className="site-search" role="search" action="/" method="get">
          <label className="ui-visually-hidden" htmlFor="site-search">
            Szukaj ofert
          </label>
          <input id="site-search" type="search" name="q" placeholder="Stanowisko lub słowo kluczowe" />
          <button type="submit" className={buttonClassName({ variant: "primary", size: "sm" })}>
            Szukaj
          </button>
        </form>
        <nav className="site-nav" aria-label="Menu kandydata">
          <NavLink href="/my-applications">Moje aplikacje</NavLink>
          <NavLink href="/profile">Profil</NavLink>
        </nav>
        <DemoUserSwitcher current={String(candidateId)} options={candidateOptions(candidateId)} />
      </div>
    </header>
  );
}
