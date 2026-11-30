import type { ReactNode } from "react";

export function DecorativeScript({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`pointer-events-none absolute font-[family-name:var(--font-fasthand)] text-[#c8c8c8] select-none ${className}`}
      aria-hidden
    >
      {children}
    </p>
  );
}