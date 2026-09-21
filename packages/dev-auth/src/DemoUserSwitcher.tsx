import { buttonClassName } from "@ofertownia/ui";
import { useId } from "react";

export interface DemoUserOption {
  value: string;
  label: string;
}

export interface DemoUserGroup {
  label: string;
  options: DemoUserOption[];
}

export interface DemoUserSwitcherProps {
  current: string;
  options: Array<DemoUserOption | DemoUserGroup>;
  label?: string;
  /** Route handler zapisujący wybór, domyślnie `/api/demo-user`. */
  action?: string;
}

function isGroup(option: DemoUserOption | DemoUserGroup): option is DemoUserGroup {
  return "options" in option;
}

/** Wybór użytkownika demo. Zwykły formularz, działa także bez JavaScriptu. */
export function DemoUserSwitcher({ current, options, label = "Użytkownik demo", action = "/api/demo-user" }: DemoUserSwitcherProps) {
  const selectId = useId();

  return (
    <form className="demo-user-switcher" method="post" action={action}>
      <label className="demo-user-switcher__label" htmlFor={selectId}>
        {label}
      </label>
      <select id={selectId} name="user" defaultValue={current} className="demo-user-switcher__select">
        {options.map((option) =>
          isGroup(option) ? (
            <optgroup key={option.label} label={option.label}>
              {option.options.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </optgroup>
          ) : (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ),
        )}
      </select>
      <button type="submit" className={buttonClassName({ size: "sm" })}>
        Przełącz
      </button>
    </form>
  );
}
