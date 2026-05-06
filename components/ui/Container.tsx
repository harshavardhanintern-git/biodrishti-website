import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "default" | "reading" | "wide";
};

const sizes = {
  default: "max-w-[1120px]",
  reading: "max-w-[780px]",
  wide: "max-w-[1200px]",
};

export function Container({ children, className = "", size = "default" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full min-w-0 px-5 sm:px-6 lg:px-8 ${sizes[size]} ${className}`}>
      {children}
    </div>
  );
}
