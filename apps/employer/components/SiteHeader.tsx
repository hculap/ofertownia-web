import { currentEmployer } from "@/lib/demo-user";
import { getEmployerDirectory } from "@/lib/directory";
import { employerApis } from "@/lib/services";
import type { EmployerDirectoryEntry } from "@ofertownia/api-client";
import { type DemoEmployer, type DemoUserGroup, DemoUserSwitcher, formatEmployer } from "@ofertownia/dev-auth";
import Link from "next/link";
import { NavLink } from "./NavLink";

function switcherOptions(directory: EmployerDirectoryEntry[], current: DemoEmployer): DemoUserGroup[] {
  const groups = directory.map((employer) => ({
    label: employer.name,
    options: employer.users.map((user) => ({ value: `${employer.id}:${user.id}`, label: user.displayName })),
  }));
  const currentValue = formatEmployer(current);
  const known = groups.some((group) => group.options.some((option) => option.value === currentValue));
  return known
    ? groups
    : [{ label: "Wybrany", options: [{ value: currentValue, label: `Pracodawca ${current.employerId}, osoba ${current.userId}` }] }, ...groups];
}

export async function SiteHeader() {
  const employer = await currentEmployer();
  const [profile, directory] = await Promise.all([
    employerApis(employer)
      .offers.getEmployerProfile()
      .catch((error: unknown) => {
        console.error("Nagłówek panelu bez nazwy firmy", error instanceof Error ? error.message : error);
        return null;
      }),
    getEmployerDirectory(),
  ]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand">
          Ofertownia <span className="site-header__product">dla pracodawców</span>
        </Link>
        {profile && <p className="site-header__company">{profile.employerName}</p>}
        <nav className="site-nav" aria-label="Menu panelu">
          <NavLink href="/">Ogłoszenia</NavLink>
          <NavLink href="/offers/new">Nowe ogłoszenie</NavLink>
        </nav>
        <DemoUserSwitcher
          label="Osoba"
          current={formatEmployer(employer)}
          options={switcherOptions(directory, employer)}
        />
      </div>
    </header>
  );
}
