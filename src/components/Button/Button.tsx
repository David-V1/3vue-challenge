import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "outline";

const getButtonClass = (variant: ButtonVariant, className?: string) =>
	[styles.button, styles[variant], className].filter(Boolean).join(" ");

type ButtonProps = ComponentProps<"button">;

/** A button performs an action. Defaults to `type="button"` so it never submits a form by accident. */
export const Button = ({ className, type = "button", ...props }: ButtonProps) => (
	<button type={type} className={getButtonClass("primary", className)} {...props} />
);

interface ButtonLinkProps extends ComponentProps<"a"> {
	variant?: ButtonVariant;
}

export const ButtonLink = ({ className, variant = "primary", ...props }: ButtonLinkProps) => (
	<a className={getButtonClass(variant, className)} {...props} />
);
