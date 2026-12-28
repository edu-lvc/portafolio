import type { SiteContent } from "@/content/types";
import { site } from "@/lib/site";

export function Footer({ content }: { content: SiteContent }) {
  const t = content.footer;

  return (
    <footer className="border-t border-line py-7 text-[13px] text-dim">
      <div className="container-page flex flex-wrap items-center justify-between gap-3">
        <p>
          © {new Date().getFullYear()} {site.shortName}. {t.rights}
        </p>
        <a href="#top" className="transition-colors hover:text-paper">
          {t.backToTop}
        </a>
      </div>
    </footer>
  );
}
