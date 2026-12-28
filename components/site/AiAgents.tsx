import type { SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Row, Rows } from "@/components/ui/rows";

export function AiAgents({ content }: { content: SiteContent }) {
  const t = content.aiAgents;

  return (
    <Section id="ai-agents" title={t.title}>
      <p className="mb-6 text-[15px] leading-relaxed text-muted">{t.intro}</p>
      <Rows>
        <Row label={t.usesLabel}>{t.uses}</Row>
        <Row label={t.toolsLabel}>
          {t.tools.map((tool, index) => (
            <span key={tool.name}>
              {index > 0 ? " · " : null}
              <a
                href={tool.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-paper underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
              >
                {tool.name}
              </a>
            </span>
          ))}
        </Row>
        <Row label={t.responsibilityLabel}>{t.responsibility}</Row>
      </Rows>
    </Section>
  );
}
