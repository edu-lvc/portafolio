import type { Locale, SiteContent } from "@/content/types";
import { alternateLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Nav({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  const other = alternateLocale(locale);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 lg:h-16 lg:flex-nowrap">
        <a
          href="#top"
          className="py-3 text-[15px] font-medium transition-colors hover:text-accent"
        >
          {site.shortName}
          <span className="sr-only"> — {content.nav.home}</span>
        </a>

        <nav
          aria-label={content.nav.label}
          className="order-last -mx-1 flex w-full gap-5 overflow-x-auto px-1 pb-3 [scrollbar-width:none] lg:order-none lg:mx-0 lg:ml-auto lg:w-auto lg:pb-0"
        >
          {Object.entries(content.nav.items).map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="shrink-0 py-1 text-sm text-muted transition-colors hover:text-paper"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={`/${other}`}
          hrefLang={other}
          className="rounded-md border border-line-strong px-2.5 py-1 font-mono text-xs uppercase text-muted transition-colors hover:text-paper"
        >
          {other}
          <span className="sr-only"> — {content.switchLanguage}</span>
        </a>
      </div>
    </header>
  );
}
