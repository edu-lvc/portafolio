import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Contribution, Locale, SiteContent } from "@/content/types";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import type { ContributionData } from "@/lib/github";
import { countByStatus } from "@/lib/pull-requests";

function PullRequests({
  items,
  locale,
}: {
  items: Contribution[];
  locale: Locale;
}) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => (
        <li key={item.url} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono text-[13px] text-paper underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
          >
            {item.repo.split("/")[1]} #{item.number}
          </a>
          <p className="text-sm leading-relaxed text-muted">
            {item.impact[locale]}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function OpenSource({
  locale,
  content,
  contributions,
}: {
  locale: Locale;
  content: SiteContent;
  contributions: ContributionData;
}) {
  const t = content.openSource;
  const { items } = contributions;
  const counts = countByStatus(items);
  const featured = t.featured.map((item) => ({
    ...item,
    counts: countByStatus(items, item.repo),
  }));
  const verified = new Intl.DateTimeFormat(locale === "es" ? "es-PA" : "en-US", {
    dateStyle: "long",
    timeZone: "America/Panama",
  }).format(new Date(contributions.verifiedAt));

  return (
    <Section id="open-source" title={t.title}>
      <p className="text-[15px] leading-relaxed text-muted">{t.intro}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {featured.map((item) => (
          <article
            key={item.name}
            className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface/40"
          >
            <Image
              src={item.image.src}
              alt={item.image.alt}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="aspect-[16/10] w-full border-b border-line object-cover object-left-top"
            />
            <div className="flex flex-1 flex-col p-6">
              <div>
                <StatusBadge tone={item.counts.merged === 0 ? "warn" : "accent"}>
                  {t.status(item.counts.merged, item.counts.open)}
                </StatusBadge>
              </div>
              <h3 className="mt-4 text-lg font-medium">{item.name}</h3>
              <p className="mt-1 text-[13px] text-dim">{item.role}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {item.body}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-accent">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-sm">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-accent"
                >
                  {t.viewPrs}
                  <span className="sr-only"> — {item.name}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 divide-y divide-line border-y border-line">
        {(["merged", "open"] as const).map((status) => (
          <details key={status} className="group">
            <summary className="flex cursor-pointer items-baseline gap-3 py-4 text-[15px] font-medium transition-colors hover:text-accent">
              <span aria-hidden="true" className="font-mono text-accent">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
              {t[status]} ({counts[status]})
            </summary>
            <div className="pb-3">
              {status === "open" ? (
                <p className="pb-2 text-sm text-warn">{t.openNote}</p>
              ) : null}
              <PullRequests
                items={items.filter((item) => item.status === status)}
                locale={locale}
              />
            </div>
          </details>
        ))}
      </div>

      <p className="mt-4 text-[13px] text-dim">
        {t.verified}{" "}
        <time dateTime={contributions.verifiedAt}>{verified}</time>. {t.imageCredit}
      </p>
    </Section>
  );
}
