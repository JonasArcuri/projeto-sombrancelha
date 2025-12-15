import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const base =
  "inline-flex items-center justify-center rounded-full font-medium transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-900 text-neutral-50 hover:scale-[1.02] hover:bg-brand-600",
  secondary:
    "bg-accent-500 text-brand-900 hover:scale-[1.02] hover:bg-accent-500/90",
  ghost:
    "border border-brand-900/15 text-brand-900 hover:scale-[1.02] hover:bg-brand-900/[0.03]",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3 text-sm md:text-base",
};

export function Button({
  variant = "primary",
  size = "lg",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}


