"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getContent } from "@/lib/i18n";

export default function NotFound() {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/es") ? "es" : "en";
  const t = getContent(locale).notFound;

  return (
    <div className="container-page flex min-h-dvh flex-col justify-center py-32">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
        404
      </span>
      <h1 className="mt-5 max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl">
        {t.title}
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
        {t.body}
      </p>
      <Link
        href={`/${locale}`}
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-accent"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        {t.cta}
      </Link>
    </div>
  );
}
