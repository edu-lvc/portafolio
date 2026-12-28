import type { SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Row, Rows } from "@/components/ui/rows";

export function Skills({ content }: { content: SiteContent }) {
  const t = content.skills;

  return (
    <Section id="skills" title={t.title}>
      <Rows>
        {t.groups.map((group) => (
          <Row key={group.name} label={group.name}>
            {group.items.join(" · ")}
          </Row>
        ))}
      </Rows>
    </Section>
  );
}
