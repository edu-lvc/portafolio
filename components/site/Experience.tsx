import type { SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/status-badge";

export function Experience({ content }: { content: SiteContent }) {
  const t = content.experience;

  return (
    <Section id="experience" title={t.title}>
      <h3 className="text-lg font-medium">{t.role}</h3>
      <p className="mt-1 text-sm text-muted">
        <span className="text-accent">{t.period}</span> · {t.org}
      </p>
      <ul className="mt-5 list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-muted marker:text-accent">
        {t.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <TagList items={t.stack} />
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {t.earlier.map((job) => (
          <li key={job.role} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
            <span className="text-sm text-dim">{job.period}</span>
            <span className="text-[15px] leading-snug">
              {job.role}
              <span className="text-muted"> · {job.org}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
