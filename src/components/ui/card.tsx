import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={`rounded-xl bg-white/80 shadow-sm shadow-black/5 ring-1 ring-black/5 backdrop-blur-sm ${className ?? ""}`}
    >
      {children}
    </div>
  );
}


