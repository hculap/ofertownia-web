import type { ReactNode } from "react";
import { cx } from "./cx";
import { formatAmount } from "./format";

export interface CounterProps {
  label: ReactNode;
  value: number;
  className?: string;
}

/** Etykieta i liczba, np. w podsumowaniach. */
export function Counter({ label, value, className }: CounterProps) {
  return (
    <div className={cx("ui-counter", className)}>
      <span className="ui-counter__label">{label}</span>
      <span className="ui-counter__value">{formatAmount(value)}</span>
    </div>
  );
}
