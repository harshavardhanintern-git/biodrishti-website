import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  tone?: "white" | "soft" | "navy";
};

const tones = {
  white: "bg-white text-navy",
  soft: "bg-soft text-navy",
  navy: "bg-navy text-white",
};

export function Section({ children, id, className = "", tone = "white" }: SectionProps) {
  return (
    <section
      id={id}
      className={`section-anchor section-flow relative isolate overflow-hidden py-14 sm:py-18 lg:py-24 ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}
