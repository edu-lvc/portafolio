import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SitePage } from "@/components/site/SitePage";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

export const dynamicParams = false;
// Refresh the GitHub pull requests at most once an hour (see lib/github.ts).
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata(locale);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <SitePage locale={locale} />;
}
