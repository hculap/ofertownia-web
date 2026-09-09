import type { ComponentPropsWithRef } from "react";
import { cx } from "./cx";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "md" | "sm";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** Klasy przycisku, także dla linków wyglądających jak przycisk. */
export function buttonClassName({ variant = "secondary", size = "md" }: ButtonStyleOptions = {}): string {
  return cx("ui-button", `ui-button--${variant}`, size === "sm" && "ui-button--sm");
}

export interface ButtonProps extends ComponentPropsWithRef<"button">, ButtonStyleOptions {
  /** Operacja w toku: przycisk jest zablokowany i oznaczony `aria-busy`. */
  pending?: boolean;
}

export function Button({
  variant,
  size,
  pending = false,
  className,
  type = "button",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(buttonClassName({ variant, size }), className)}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      {...props}
    >
      {children}
    </button>
  );
}
