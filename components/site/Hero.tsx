import { ArrowUpRight, Download, Mail } from "lucide-react";
import type { SiteContent } from "@/content/types";
import { site } from "@/lib/site";

const linkClass =
  "inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-paper/40";

export function Hero({
  content,
  counts,
}: {
  content: SiteContent;
  counts: { merged: number; open: number };
}) {
  const t = content.hero;
  const stats = [
    { value: "3+", label: t.stats.years },
    { value: counts.merged, label: t.stats.merged },
    { value: counts.open, label: t.stats.open },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-page pb-14 pt-32 sm:pb-16 sm:pt-36"
    >
      <p className="text-sm text-accent">{t.availability}</p>
      <h1
        id="hero-title"
        className="mt-5 text-[clamp(2.4rem,7vw,4.75rem)] font-medium leading-none tracking-[-0.045em]"
      >
        {site.shortName}
      </h1>
      <p className="mt-5 text-lg text-paper sm:text-xl">{t.role}</p>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        {t.intro}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-accent"
        >
          <Mail size={15} aria-hidden="true" />
          {t.contactCta}
        </a>
        <a href={site.cv} download hrefLang="es" className={linkClass}>
          <Download size={15} aria-hidden="true" />
          {t.cvCta}
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer noopener" className={linkClass}>
          LinkedIn
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <a href={site.github} target="_blank" rel="noreferrer noopener" className={linkClass}>
          GitHub
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <ul className="mt-12 grid max-w-2xl grid-cols-3 gap-5 border-t border-line pt-6">
        {stats.map((stat) => (
          <li key={stat.label}>
            <span className="block font-mono text-2xl text-paper">
              {stat.value}
            </span>
            <span className="mt-1 block text-[13px] leading-snug text-muted">
              {stat.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
