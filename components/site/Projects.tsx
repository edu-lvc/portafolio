import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { StatusBadge, TagList } from "@/components/ui/status-badge";

export function Projects({ content }: { content: SiteContent }) {
  const t = content.projects;

  return (
    <Section id="projects" title={t.title}>
      <div className="grid gap-4 sm:grid-cols-2">
        {t.items.map((project) => (
          <article
            key={project.name}
            className={cn(
              "flex flex-col overflow-hidden rounded-xl border border-line bg-surface/40",
              project.image && "sm:col-span-2",
            )}
          >
            {project.image ? (
              <Image
                src={project.image.src}
                alt={project.image.alt}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="w-full border-b border-line"
              />
            ) : null}
            <div className="flex flex-1 flex-col p-6">
            <div>
              <StatusBadge tone={project.inDevelopment ? "warn" : "accent"}>
                {project.status}
              </StatusBadge>
            </div>
            <h3 className="mt-4 text-lg font-medium">{project.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {project.body}
            </p>
            <TagList items={project.stack} />
            <p className="mt-auto pt-5 text-sm">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-accent"
                >
                  {project.linkLabel}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="text-dim">{project.linkLabel}</span>
              )}
            </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
