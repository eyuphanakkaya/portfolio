import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "dark" | "light" | "outline" };

export function Button({ className = "", variant = "light", ...props }: ButtonProps) {
  return <button className={`button button-${variant} ${className}`} {...props} />;
}
