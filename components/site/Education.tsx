import type { EducationEntry, SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";

function Entries({ items }: { items: EducationEntry[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((entry) => (
        <li
          key={entry.title}
          className="flex items-baseline justify-between gap-4 py-3"
        >
          <span className="text-[15px] leading-snug">
            {entry.title}
            <span className="text-muted"> · {entry.org}</span>
          </span>
          <span className="shrink-0 text-[13px] text-dim">{entry.status}</span>
        </li>
      ))}
    </ul>
  );
}

export function Education({ content }: { content: SiteContent }) {
  const t = content.education;

  return (
    <Section id="education" title={t.title}>
      <Entries items={t.education} />
      <h3 className="mb-3 mt-8 text-[15px] font-medium">
        {t.certificationsLabel}
      </h3>
      <Entries items={t.certifications} />
      <h3 className="mb-3 mt-8 text-[15px] font-medium">{t.coursesLabel}</h3>
      <Entries items={t.courses} />
      <p className="mt-4 text-[13px] text-dim">{t.verifyNote}</p>
      <p className="mt-6 text-[15px] text-muted">
        <span className="font-medium text-paper">{t.volunteeringLabel}:</span>{" "}
        {t.volunteering}
      </p>
      <p className="mt-2 text-[15px] text-muted">
        <span className="font-medium text-paper">{t.languagesLabel}:</span>{" "}
        {t.languages}
      </p>
    </Section>
  );
}
