import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "primary" | "outline" | "ghost" | "custom";
type Size = "default" | "sm" | "icon";

export function EdgeButton({
  variant = "primary",
  size = "default",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}) {
  const variantClass =
    variant === "gold"
      ? "edge-btn-gold"
      : variant === "outline"
        ? "edge-btn-outline"
        : variant === "ghost"
          ? "edge-btn-ghost"
          : variant === "custom"
            ? ""
            : "edge-btn-primary";
  const sizeClass = size === "icon" ? "edge-btn-icon" : size === "sm" ? "edge-btn-sm" : "";
  const baseClass = variant === "custom" || className?.includes("btn-border-fill") ? "" : "edge-btn";
  const isAnimation = className?.includes("btn-17-animation");
  return (
    <button className={`${baseClass} ${variantClass} ${sizeClass} ${className}`} {...props}>
      {isAnimation ? children : children}
    </button>
  );
}
