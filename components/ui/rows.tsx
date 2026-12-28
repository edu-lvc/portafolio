import type { ReactNode } from "react";

export function Rows({ children }: { children: ReactNode }) {
  return (
    <dl className="divide-y divide-line border-y border-line">{children}</dl>
  );
}

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-[15px] font-medium text-paper">{label}</dt>
      <dd className="text-[15px] leading-relaxed text-muted">{children}</dd>
    </div>
  );
}
