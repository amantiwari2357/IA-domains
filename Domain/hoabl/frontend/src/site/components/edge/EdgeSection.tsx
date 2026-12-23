import type { ReactNode } from "react";

export function EdgeSection({
  id,
  kicker,
  title,
  dark = false,
  className = "",
  children,
}: {
  id: string;
  kicker?: string;
  title: string;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const hasCustomPx = className.includes("px-") || className.includes("p-");
  const pxClass = hasCustomPx ? "" : "px-5 sm:px-8 lg:px-16";

  return (
    <section
      id={id}
      className={`scroll-mt-4 py-3 sm:py-4 ${pxClass} ${
        dark
          ? "bg-[var(--domain-forest,#1F3D30)] text-[var(--domain-forest-fg,#F3EEE3)]"
          : ""
      } ${className}`}
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 pt-2 text-center">
          <h2 className="font-display text-3xl leading-none sm:text-5xl lg:text-6xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
