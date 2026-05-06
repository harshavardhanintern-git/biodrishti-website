import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-light-teal/25 bg-white p-6 shadow-[0_18px_50px_rgba(13,27,42,0.06)] transition duration-200 ease-out hover:-translate-y-1 hover:border-light-teal/45 hover:shadow-[0_22px_60px_rgba(13,27,42,0.09)] ${className}`}
    >
      {children}
    </div>
  );
}
