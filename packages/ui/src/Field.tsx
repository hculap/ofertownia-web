import { type ReactNode, useId } from "react";
import { cx } from "./cx";

/** Atrybuty, które pole przekazuje kontrolce (input, select, textarea). */
export interface FieldControlProps {
  id: string;
  name: string;
  required: boolean | undefined;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}

export interface FieldProps {
  label: ReactNode;
  name: string;
  hint?: ReactNode;
  /** Komunikat lub lista komunikatów błędu wyświetlana pod kontrolką. */
  error?: string | readonly string[] | null;
  required?: boolean;
  /** `checkbox`: kontrolka przed etykietą, w jednej linii. */
  variant?: "default" | "checkbox";
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
}

export function Field({ label, name, hint, error, required, variant = "default", className, children }: FieldProps) {
  const id = useId();
  const controlId = `${id}-control`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const messages = error == null ? [] : typeof error === "string" ? [error] : error;
  const invalid = messages.length > 0;
  const describedBy = cx(hint != null && hintId, invalid && errorId) || undefined;

  const control = children({
    id: controlId,
    name,
    required,
    "aria-invalid": invalid ? true : undefined,
    "aria-describedby": describedBy,
  });
  const labelElement = (
    <label className="ui-field__label" htmlFor={controlId}>
      {label}
      {required && (
        <span className="ui-field__required" aria-hidden="true">
          {" *"}
        </span>
      )}
    </label>
  );

  return (
    <div className={cx("ui-field", variant === "checkbox" && "ui-field--checkbox", invalid && "ui-field--invalid", className)}>
      {variant === "checkbox" ? (
        <div className="ui-field__inline">
          {control}
          {labelElement}
        </div>
      ) : (
        <>
          {labelElement}
          {control}
        </>
      )}
      {hint != null && (
        <p id={hintId} className="ui-field__hint">
          {hint}
        </p>
      )}
      {invalid && (
        <p id={errorId} className="ui-field__error">
          {messages.join(" ")}
        </p>
      )}
    </div>
  );
}
