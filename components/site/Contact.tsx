import type { SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";

export function Contact({ content }: { content: SiteContent }) {
  const t = content.contact;

  return (
    <Section id="contact" title={t.title}>
      <p className="text-[15px] leading-relaxed text-muted">{t.lead}</p>
      <a
        href={`mailto:${site.email}`}
        className="mt-4 inline-block break-all text-[clamp(1.25rem,3.4vw,1.9rem)] font-medium tracking-[-0.02em] transition-colors hover:text-accent"
      >
        {site.email}
      </a>
      <p className="mt-3 text-sm text-dim">{t.availability}</p>
    </Section>
  );
}
