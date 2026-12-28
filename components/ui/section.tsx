import type { ReactNode } from "react";
import type { SectionId } from "@/content/types";

export function Section({
  id,
  title,
  children,
}: {
  id: SectionId;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line py-12 sm:py-16"
    >
      <div className="container-page grid gap-7 lg:grid-cols-12 lg:gap-10">
        <h2
          id={`${id}-title`}
          className="text-xl font-medium tracking-[-0.02em] sm:text-2xl lg:col-span-4"
        >
          {title}
        </h2>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
